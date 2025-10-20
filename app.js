const express = require('express')
const path = require('path')
const app = express()

// Signed url response disposition attachment (forces the browser to download the file)


app.get('/download', (req, res) => {
    // Path to the file you want to offer for download
    const filePath = path.join(__dirname, 'example_file.txt')

    // Set headers to prompt file download
    res.download(filePath, 'downloaded_file.txt', (err) => {
        if (err) {
            // Only send error response if headers haven't been sent yet
            if (!res.headersSent) {
                res.status(500).send('File not found?')
            }
        }
    })
})

app.listen(777, () => {
    console.log('Server is running on http://localhost:777')
})