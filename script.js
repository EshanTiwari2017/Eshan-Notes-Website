document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');
    const saveButton = document.getElementById('saveButton');
    const openButton = document.getElementById('openButton');
    const clearButton = document.getElementById('clearButton');
    const fileInput = document.getElementById('fileInput');

    saveButton.addEventListener('click', () => {
        const textToSave = editor.value;
        if (textToSave.length === 0) {
            alert('Cannot save an empty file!');
            return;
        }

        // We'll prompt the user for the full filename, including the extension.
        let fileName = prompt('Enter a name for your note:', 'MyNote.txt');
        
        if (!fileName) {
            return; // User cancelled the prompt
        }

        // The next three lines are the old code that forced the .txt extension.
        // if (!fileName.endsWith('.txt')) {
        //     fileName += '.txt';
        // }

        const blob = new Blob([textToSave], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName; // Now, it will use the exact filename provided by the user
        link.click();
        URL.revokeObjectURL(link.href);
    });

    openButton.addEventListener('click', () => {
        fileInput.click();
    });

    clearButton.addEventListener('click', () => {
        editor.value = '';
    });

    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) {
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            editor.value = e.target.result;
        };
        reader.onerror = () => {
            alert('Error reading the file.');
        };
        reader.readAsText(file);
    });
});