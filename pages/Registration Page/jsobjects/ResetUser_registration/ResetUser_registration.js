export default {
    async ResetButtonClick () {
        // Force reset each input field using its exact case-sensitive ID name
        resetWidget("FirstName", true);
        resetWidget("LastName", true);
        resetWidget("Email", true);
        resetWidget("Password", true);
        resetWidget("Confirm_Password", true);
        
        // Optional alert to confirm the action to the user
        showAlert("Registration form cleared.", "info");
    }
}
