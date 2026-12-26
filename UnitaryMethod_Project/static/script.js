const form = document.getElementById("calculatorForm");
const message = document.getElementById("message");
const resultCard = document.getElementById("resultCard");
const calculateButton = document.getElementById("calculateButton");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    message.textContent = "";
    resultCard.hidden = true;
    calculateButton.disabled = true;
    calculateButton.textContent = "Calculating...";

    const quantity = document.getElementById("quantity").value;
    const total_price = document.getElementById("total_price").value;

    try {
        // Client sends the input to the Flask server as JSON.
        const response = await fetch("/calculate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity, total_price })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Calculation failed.");

        // Client displays the result returned by the server.
        document.getElementById("unitPrice").textContent =
            "Rs. " + Number(data.unit_price).toFixed(2);
        document.getElementById("calculationDetails").textContent =
            `${data.total_price} ÷ ${data.quantity} = ${Number(data.unit_price).toFixed(2)}`;
        resultCard.hidden = false;
        message.textContent = data.message;
        message.style.color = "#176b38";
        loadHistory();
    } catch (error) {
        message.textContent = error.message;
        message.style.color = "#b42318";
    } finally {
        calculateButton.disabled = false;
        calculateButton.textContent = "Calculate";
    }
});

async function loadHistory() {
    const history = document.getElementById("history");
    history.textContent = "Loading history...";
    try {
        const response = await fetch("/history");
        if (!response.ok) throw new Error("Could not load history.");
        const records = await response.json();
        history.replaceChildren();

        if (records.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty";
            empty.textContent = "No calculations saved yet.";
            history.appendChild(empty);
            return;
        }

        records.forEach((record) => {
            const item = document.createElement("div");
            item.className = "history-item";
            item.textContent =
                `Quantity: ${record.quantity} | Total price: Rs. ${record.total_price} | Price per unit: Rs. ${Number(record.unit_price).toFixed(2)}`;

            const date = document.createElement("small");
            date.textContent = `Saved: ${record.created_at}`;
            item.appendChild(date);
            history.appendChild(item);
        });
    } catch (error) {
        history.textContent = error.message;
    }
}

document.getElementById("historyButton").addEventListener("click", loadHistory);
