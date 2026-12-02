function checkSpam() {
    const email = document.getElementById("emailText").value;
    const result = document.getElementById("result");

    if (email.trim() === "") {
        result.style.color = "orange";
        result.textContent = "Please enter an email message.";
        return;
    }

    const spamWords = [
        "win money",
        "free prize",
        "claim now",
        "lottery",
        "click here",
        "congratulations",
        "urgent",
        "limited offer",
        "you have won",
        "cash prize",
        "earn money"
    ];

    const text = email.toLowerCase();
    let count = 0;

    for (const word of spamWords) {
        if (text.includes(word)) {
            count++;
        }
    }

    if (count >= 2) {
        result.style.color = "red";
        result.textContent = "⚠ Spam Email Detected!";
    } else {
        result.style.color = "green";
        result.textContent = "✓ This Email is Not Spam.";
    }
}
