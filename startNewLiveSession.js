async function startNewLiveSession(userId) {
    const chatRef = firebase.firestore().collection('chats').doc(userId);

    try {
        // Clear chat data
        await chatRef.set({ messages: [] });

        console.log("New live session started, chat reset.");
    } catch (error) {
        console.error("Error starting new live session: ", error);
    }
} 