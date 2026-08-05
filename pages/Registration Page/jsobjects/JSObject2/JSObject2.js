export default {
    async RegisterButtonClick () {
        // 1. EXTRACT DATA DIRECTLY BY WIDGET NAME (No "this.widgets")
        const fName = FirstName.text.trim();
        const lName = LastName.text.trim();
        const emailInput = Email.text.trim();
        const pass = PasswordInput.text;
        const confirmPass = Confirm_Password.text; // Ensure your fifth widget ID matches this casing exactly

        // 2. CLIENT-SIDE FORMAT AND COMPLEXITY VALIDATION
        const nameRules = /^[a-zA-Z\s]{2,30}$/; 
        const emailRules = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Password: 8+ chars, 1 uppercase, 1 lowercase, 1 digit, 1 special symbol
        const passwordRules = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        if (!nameRules.test(fName) || !nameRules.test(lName)) {
            return showAlert("Names must contain only letters (2-30 characters).", "error");
        }

        if (!emailRules.test(emailInput)) {
            return showAlert("Please enter a valid email address.", "error");
        }

        if (!passwordRules.test(pass)) {
            return showAlert("Password must be 8+ characters with 1 uppercase, 1 lowercase, 1 number, and 1 special character.", "error");
        }

        // 3. PASSWORDS MATCH VERIFICATION
        if (pass !== confirmPass) {
            return showAlert("Passwords do not match. Please verify.", "error");
        }

        // 4. PERSIST TO POSTGRESQL LAYER
        try {
            // Note: Use 'this.queries' or execute the query name directly depending on your GenW version
            await RegisterUserQuery.run({
                first: fName,
                last: lName,
                email: emailInput,
                plain_password: pass
            });

            showAlert("Account created successfully!", "success");

            // Reset UI inputs post-success directly using the widget names
            resetWidget("FirstName", true);
            resetWidget("LastName", true);
            resetWidget("Email", true);
            resetWidget("PasswordInput", true);
            resetWidget("Confirm_Password", true);

        } catch (error) {
            console.error("GenW Registration Failure:", error);
            showAlert("Registration failed. This email may already be in use.", "error");
        }
    }
}
