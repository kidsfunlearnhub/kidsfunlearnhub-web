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

  let notificationTitle;
  let notificationBody;

  if (newItems.length === 1) {
    const ws = newItems[0];
    notificationTitle = "🎁 Today's Free Printable Worksheet is Live!";
    notificationBody = `${ws.title} — Download & print now for free on KidsFunLearnHub!`;
  } else {
    notificationTitle = `🎁 ${newItems.length} New Free Worksheets are Live!`;
    notificationBody = `${newItems[0].title} & more are ready to print for free on KidsFunLearnHub!`;
  }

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