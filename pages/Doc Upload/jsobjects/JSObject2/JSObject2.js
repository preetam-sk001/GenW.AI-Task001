export default {
    async Button1onClick () {
        if (!DeloitteFilePicker1.files || DeloitteFilePicker1.files.length === 0) {
            showAlert('Please select a document before uploading.', 'warning');
            return;
        }

        try {
            showAlert('Uploading processed file string to Knowledge Base...', 'info');
            
            // Execute the query now that it maps clean JSON data
            await API_PSK.run();
            
            showAlert('Success! Document vectorized into the Knowledge Base.', 'success');
            resetWidget('DeloitteFilePicker1');

        } catch (error) {
            showAlert('Ingest Failed: ' + error.message, 'error');
        }
    }
}
