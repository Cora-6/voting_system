document.addEventListener('DOMContentLoaded', function() {
    const messageBox = document.getElementById('message');
    //const closeMessageButton = document.getElementById('close-message');

    // if (!messageBox) {
    //     console.error('Message box or close button not found');
    //     return;
    // }

    // 显示消息框
    function showMessage(message) {
        const messageText = document.getElementById('message-text');
        if (messageText) {
            messageText.textContent = message;
            messageBox.style.display = 'block';
            setTimeout(hideMessage, 1000); // 自动隐藏
        }
    }

    // 隐藏消息框
    function hideMessage() {
        messageBox.style.display = 'none';
    }

    // 手动关闭消息框
    // closeMessageButton.addEventListener('click', hideMessage);

    // 点击投票按钮时显示消息
    document.getElementById('vote-cats').addEventListener('click', function() {
        vote('Cats');
    });

    document.getElementById('vote-dogs').addEventListener('click', function() {
        vote('Dogs');
    });

    function vote(option) {
        fetch('/vote', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ option: option })
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                showMessage('Vote recorded!');
            } else {
                showMessage('Error recording vote.');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showMessage('Error recording vote.');
        });
    }
});