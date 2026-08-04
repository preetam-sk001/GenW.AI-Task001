export default {
    async Button1onClick () {
        // 1. EXTRACT DATA FROM WIDGETS
        // Assumes your widgets are named exactly 'username' and 'password'
        const usernameInput = this.widgets.username.text; 
        const passwordInput = this.widgets.password.text;
        
        // 2. CLIENT-SIDE REGEX VALIDATION
        // Username: 4-15 characters, alphanumeric & underscores only
        const usernameRules = /^[a-zA-Z0-9_]{4,15}$/;
        // Password: Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special character
        const passwordRules = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        if (!usernameRules.test(usernameInput)) {
            return this.showAlert("Error: Username must be 4-15 alphanumeric characters.", "error");
        }

        if (!passwordRules.test(passwordInput)) {
            return this.showAlert("Error: Password fails baseline security complexity rules.", "error");
        }

        // 3. EXECUTE SAFE DATABASE QUERY
        try {
            // Triggers your pre-configured GenW Query built for public.userspsk
            // Pass the validated username parameter to the query runner
            const dbResponse = await this.queries.CheckUserQuery.run({ 
                username: usernameInput 
            });

            // If the query returns no matching rows, authentication fails
            if (!dbResponse || dbResponse.length === 0) {
                return this.showAlert("Invalid username or password.", "error");
            }

            // Extract the user record matching the input row
            const dbUser = dbResponse[0];

            // Note: Update 'password_hash' to match your actual column header name in public.userspsk
            if (passwordInput !== dbUser.password_hash) { 
                return this.showAlert("Invalid username or password.", "error");
            }

            this.showAlert("Access Granted! Welcome back.", "success");
            
            // Pro Tip: Route users to a protected canvas page upon success
            // this.navigateTo("DashboardPage");

        } catch (error) {
            console.error("GenW Database Exception:", error);
            this.showAlert("Error connecting to the database infrastructure.", "error");
        }
    }
}
