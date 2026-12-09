const fs = require('fs');
const path = require('path');
const { Expo } = require('expo-server-sdk');
const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

const NEWLY_PUBLISHED_PATH = path.join(__dirname, '..', 'newly_published.json');

function loadNewlyPublished() {
  if (!fs.existsSync(NEWLY_PUBLISHED_PATH)) {
    return [];
  }
  const raw = fs.readFileSync(NEWLY_PUBLISHED_PATH, 'utf-8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

function loadServiceAccount() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  }
  const localKeyPath = path.join(__dirname, 'serviceAccountKey.json');
  if (fs.existsSync(localKeyPath)) {
    return require(localKeyPath);
  }
  throw new Error('FIREBASE_SERVICE_ACCOUNT secret ya local serviceAccountKey.json nahi mila.');
}

function getISTDayOfWeek() {
  const now = new Date();
  const istTime = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return istTime.getUTCDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
}

function shortenTitle(title, maxLen = 32) {
  const clean = (title || 'New Activity Sheet').trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen - 1).trimEnd() + '…';
}

function buildNotificationMessage(newItems) {
  const day = getISTDayOfWeek();
  const firstShortTitle = shortenTitle(newItems[0].title, 32);

  if (newItems.length > 1) {
    return {
      title: `🎁 ${newItems.length} Free Worksheets Ready!`,
      body: `${firstShortTitle} & more are live — tap to download & print free on KidsFunLearnHub.`,
    };
  }

  const templates = [
    {
      // Sunday
      title: `🎨 Sunday Fun: ${firstShortTitle}`,
      body: 'Free printable sheet is live! Enjoy screen-free playtime together on KidsFunLearnHub.',
    },
    {
      // Monday
      title: `✨ Free Sheet: ${firstShortTitle}`,
      body: 'Start the week with a fun 15-min activity — tap to download & print free now!',
    },
    {
      // Tuesday
      title: `✏️ Free Activity: ${firstShortTitle}`,
      body: 'Evening study sheet is ready! Print in Color or B&W for free on KidsFunLearnHub.',
    },
    {
      // Wednesday
      title: `🧠 Brain Fun: ${firstShortTitle}`,
      body: 'Midweek screen-free practice is live — tap to get your free printable PDF now!',
    },
    {
      // Thursday
      title: `🎁 Free Printable: ${firstShortTitle}`,
      body: 'A fresh worksheet for your little one is ready — download free on KidsFunLearnHub.',
    },
    {
      // Friday
      title: `🌟 Friday Freebie: ${firstShortTitle}`,
      body: 'Fun evening worksheet is live! Tap to download & print in Color or B&W for free.',
    },
    {
      // Saturday
      title: `🎉 Weekend Sheet: ${firstShortTitle}`,
      body: 'Keep your child happily busy today — tap to download & print this free PDF!',
    },
  ];

  return templates[day] || templates[1];
}

async function sendBroadcastNotification(db, expo, title, messageBody) {
  console.log('Fetching tokens from Firestore...');
  const snapshot = await db.collection('push_tokens').get();

  if (snapshot.empty) {
    console.log('No registered devices found.');
    return;
  }

  console.log(`Found ${snapshot.size} device(s). Preparing broadcast payload...`);
  const messages = [];

  snapshot.forEach((doc) => {
    const token = doc.data().token;

    if (!Expo.isExpoPushToken(token)) {
      console.warn(`Invalid Expo Push Token: ${token}`);
      return;
    }

    messages.push({
      to: token,
      sound: 'default',
      title: title,
      body: messageBody,
      data: { route: 'index' },
    });
  });

  if (messages.length === 0) {
    console.log('No valid Expo push tokens found.');
    return;
  }

  const chunks = expo.chunkPushNotifications(messages);
  console.log(`Split ${messages.length} messages into ${chunks.length} batch(es). Sending...`);

  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];

    try {
      const ticketChunk = await expo.sendPushNotificationsAsync(chunk);
      console.log(`Batch ${i + 1}/${chunks.length} sent. Checking for dead tokens...`);

      for (let ticketIndex = 0; ticketIndex < ticketChunk.length; ticketIndex++) {
        const ticket = ticketChunk[ticketIndex];

        if (ticket.status === 'error') {
          const failedMessage = chunk[ticketIndex];
          const deadToken = failedMessage.to;

          if (ticket.details && ticket.details.error === 'DeviceNotRegistered') {
            console.log(`Cleaning up dead token: ${deadToken}`);
            await db.collection('push_tokens').doc(deadToken).delete();
          } else {
            console.error(`Error sending to ${deadToken}:`, ticket.message);
          }
        }
      }
    } catch (error) {
      console.error(`Error sending batch ${i + 1}:`, error);
    }
  }

  console.log('Broadcast and cleanup complete!');
}

async function main() {
  const newItems = loadNewlyPublished();

  if (newItems.length === 0) {
    console.log('No newly published worksheets today. Skipping push notification.');
    process.exit(0);
  }

  const { title: notificationTitle, body: notificationBody } = buildNotificationMessage(newItems);

  const serviceAccount = loadServiceAccount();
  initializeApp({
    credential: cert(serviceAccount),
  });

  const db = getFirestore();
  const expo = new Expo();

  console.log(`Sending notification: "${notificationTitle}" -> "${notificationBody}"`);
  await sendBroadcastNotification(db, expo, notificationTitle, notificationBody);
  process.exit(0);
}

main().catch((err) => {
  console.error('Fatal Push Notification Error:', err);
  process.exit(1);
});