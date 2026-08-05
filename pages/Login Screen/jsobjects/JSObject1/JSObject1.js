export default {
    async Button1onClick () {
        // CHANGE THESE TWO NAMES TO MATCH YOUR CANVAS WIDGET PROPERTY IDS EXACTLY
        const emailInputVal = EmailInput.text || EmailInput.value;
        const passwordInputVal = PasswordInput.text || PasswordInput.value;

        if (!emailInputVal || !passwordInputVal) {
            showAlert('Please enter both your email and password.', 'warning');
            return; 
        }

        try {
            const response = await CheckUserLoginQuery.run({
                emailParam: emailInputVal,
                passwordParam: passwordInputVal
            });

            if (response && response.length > 0) {
                const sessionToken = response[0].token || response[0].id;
    						storeValue('authToken', sessionToken); 
								showAlert('Login successful! Welcome back.', 'success');
                navigateTo('AI Assistant', {}); 
            } else {
                showAlert('Access Denied: Invalid email or password.', 'error');
            }
        } catch (error) {
            showAlert('System Error: ' + (error.message || JSON.stringify(error)), 'error');
        }
    }
}
