const rawName = prompt("Enter customer name:");
const customerName = rawName === null ? "" : rawName.trim();

if (!customerName) {
  console.log("Invalid name: customer name is required.");
  alert("Customer name is required. Stopping checkout.");
} else {
  const rawPhone = prompt("Enter customer phone number:");
  const cleanedPhone = rawPhone === null ? "" : rawPhone.replace(/\s+/g, "");

  const isValidPhone =
    cleanedPhone.length === 10 &&
    (cleanedPhone.startsWith("07") || cleanedPhone.startsWith("01"));

  if (!isValidPhone) {
    console.log(
      "Invalid phone: enter a 10-digit number starting with 07 or 01.",
    );
    alert(
      "Phone number must be 10 digits starting with 07 or 01. Stopping checkout.",
    );
  } else {
    const formattedPhone = "254" + cleanedPhone.slice(1);
    console.log("Customer:", customerName);
    console.log("Formatted phone:", formattedPhone);

    // Prompt 3: transaction type with Number() and switch
    const rawType = prompt(
      "Select transaction type:\n1. Send money\n2. Withdraw cash\n3. Pay a business",
    );
    const typeChoice = Number(rawType === null ? "" : rawType.trim());
    let transactionType = "";

    switch (typeChoice) {
      case 1:
        transactionType = "Send money";
        break;
      case 2:
        transactionType = "Withdraw cash";
        break;
      case 3:
        transactionType = "Pay a business";
        break;
      default:
        console.log("Invalid transaction type: enter 1, 2, or 3.");
        alert(
          "Unknown transaction type. Please enter 1, 2, or 3. Stopping checkout.",
        );
    }

    if (transactionType !== "") {
      console.log("Transaction type:", transactionType);
      const MAX_AMOUNT = 150000;
      const MIN_WITHDRAWAL = 50;

      const rawAmount = prompt("Enter transaction amount (KES):");
      const trimmedAmount = rawAmount === null ? "" : rawAmount.trim();
      const amount = Number(trimmedAmount);

      if (trimmedAmount === "") {
        console.log("Invalid amount: amount is required.");
        alert("Amount is required. Stopping checkout.");
      } else if (Number.isNaN(amount)) {
        console.log("Invalid amount: enter a valid number.");
        alert("Please enter a valid numeric amount. Stopping checkout.");
      } else if (amount <= 0) {
        console.log("Invalid amount: amount must be greater than 0.");
        alert("Amount must be greater than 0. Stopping checkout.");
      } else if (amount > MAX_AMOUNT) {
        console.log(
          "Invalid amount: exceeds maximum limit of " + MAX_AMOUNT + ".",
        );
        alert("Amount cannot exceed " + MAX_AMOUNT + ". Stopping checkout.");
      } else if (typeChoice === 2 && amount < MIN_WITHDRAWAL) {
        console.log("Refused: minimum withdrawal " + MIN_WITHDRAWAL);
        alert("Refused: minimum withdrawal " + MIN_WITHDRAWAL);
      } else {
        console.log("Validated amount:", amount);

        let fee = 0;

        if (typeChoice === 1) {
          if (amount <= 100) {
            fee = 1;
          } else if (amount <= 1000) {
            fee = 13;
          } else if (amount <= 5000) {
            fee = 53;
          } else if (amount <= 20000) {
            fee = 87;
          } else {
            fee = 108;
          }
        } else if (typeChoice === 2) {
          if (amount <= 100) {
            fee = 11;
          } else if (amount <= 1000) {
            fee = 29;
          } else if (amount <= 5000) {
            fee = 36;
          } else if (amount <= 20000) {
            fee = 71;
          } else {
            fee = 83;
          }
        } else if (typeChoice === 3) {
          if (amount <= 20000) {
            fee = 0;
          } else {
            fee = 90;
          }
        }

        const totalDebit = amount + fee;
        const feeDisplay = fee === 0 ? "FREE" : `KES ${fee.toFixed(2)}`;

        const receipt = [
          "==================",
          `Customer: ${customerName.toUpperCase()}`,
          `Phone: ${formattedPhone}`,
          `Transaction: ${transactionType}`,
          `Amount: KES ${amount.toFixed(2)}`,
          `Fee: ${feeDisplay}`,
          `Total: KES ${totalDebit.toFixed(2)}`,
          "==================",
        ].join("\n");

        console.log(receipt);
        alert(receipt);
      }
    }
  }
}
