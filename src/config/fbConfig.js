import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import "firebase/compat/auth";

// Initialize Firebase
var config = {
  apiKey: "AIzaSyA4RSuJ7xj112nrES3v_Q0orU2pmaNXY7Q",
  authDomain: "projectstackapp.firebaseapp.com",
  databaseURL: "https://projectstackapp.firebaseio.com",
  projectId: "projectstackapp",
  storageBucket: "projectstackapp.appspot.com",
  messagingSenderId: "167168339455"
};
firebase.initializeApp(config);
firebase.firestore().settings({ timestampsInSnapshots: true });

export default firebase;
