document.getElementById('vote-cats').addEventListener('click', function() {vote('Cats');});
document.getElementById('vote-dogs').addEventListener('click', function() {vote('Dogs');});

function vote(option) {
    fetch('/vote', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ option: option })
    })
    .then(response => response.json())
    .then(data => {document.getElementById('message').textContent = data.status === 'success' ? 'Vote recorded!' : 'Error recording vote.';})
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('message').textContent = 'Error recording vote.';
    });
}