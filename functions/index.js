const functions = require("firebase-functions/v1");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

initializeApp();

exports.helloWorld = functions.https.onRequest((request, response) => {
  response.send("Hello from Firebase!");
});

const createNotification = notification => {
  return getFirestore()
    .collection("notification")
    .add(notification)
    .then(doc => console.log("Notification added", doc));
};

exports.projectCreated = functions.firestore
  .document("/projects/{ptojectId}")
  .onCreate(doc => {
    const project = doc.data();
    const notification = {
      content: "Added a new project",
      user: `${project.authorFirstName} ${project.authorLastName}`,
      time: FieldValue.serverTimestamp()
    };
    return createNotification(notification);
  });

exports.userJoined = functions.auth.user().onCreate(user => {
  return getFirestore()
    .collection("users")
    .doc(user.uid)
    .get()
    .then(doc => {
      const newUser = doc.data();
      const notification = {
        content: "Joined the Party",
        user: `${newUser.firstName} ${newUser.lastName}`,
        time: FieldValue.serverTimestamp()
      };
      return createNotification(notification);
    });
});
