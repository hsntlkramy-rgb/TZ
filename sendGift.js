const giftCost = 100; // Example: If a gift costs 100 coins

function getCurrentUser() {
    const user = firebase.auth().currentUser;
    if (!user) {
        console.error("User is not authenticated!");
        return null;
    }
    return user;
}

// Function to fetch user data
async function fetchUserData(userId) {
    const userRef = firebase.firestore().collection('userInfo').doc(userId);
    const userDoc = await userRef.get();
    if (!userDoc.exists) {
        console.error("User does not exist!");
        return null;
    }
    return userDoc.data();
}

// Function to send a gift
async function sendGift(gift) {
    const user = firebase.auth().currentUser;

    if (!user) {
        console.error("User is not authenticated!");
        return;
    }

    const userId = user.uid;
    const userRef = firebase.firestore().collection('userInfo').doc(userId);

    try {
        console.log("Attempting to send gift...");

        // Fetch user document from Firestore
        const userDoc = await userRef.get();
        if (!userDoc.exists) {
            console.error("User does not exist!");
            return;
        }

        // Retrieve balance from user document
        const currentBalance = userDoc.data().balance;
        console.log("Current balance:", currentBalance);
        console.log("Gift cost:", gift.coins);

        // Check balance
        if (currentBalance < gift.coins) {
            alert("Your balance is not enough. Please purchase more coins.");
            console.log("Gift not sent due to insufficient balance.");
            return;
        }

        // Deduct balance
        const newBalance = currentBalance - gift.coins;
        console.log("New balance:", newBalance);

        // Update balance in Firestore
        await userRef.update({ balance: newBalance });
        console.log("Balance updated in Firestore.");

        console.log("Gift sent successfully.");
    } catch (error) {
        console.error("Error sending gift: ", error);
    }
}

// Fetch and display user balance
async function displayUserBalance() {
    const user = firebase.auth().currentUser;
    if (!user) {
        console.error("User is not authenticated!");
        return;
    }

    const userId = user.uid;
    const userRef = firebase.firestore().collection('userInfo').doc(userId);

    try {
        const userDoc = await userRef.get();
        if (userDoc.exists) {
            const balance = userDoc.data().balance;
            console.log("Fetched balance:", balance);
            const balanceElement = document.getElementById('user-balance');
            if (balanceElement) {
                balanceElement.textContent = `${balance} coins`;
                console.log("Balance displayed in UI.");
            } else {
                console.error("Balance element not found in the UI.");
            }
        } else {
            console.error("User document does not exist.");
        }
    } catch (error) {
        console.error("Error fetching balance:", error);
    }
}

displayUserBalance();

console.log("Attempting to send gift...");
sendGift(giftCost); 