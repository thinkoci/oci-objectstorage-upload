const fs = require('fs');
const path = require('path');
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const common = require('oci-common');
const objectStorage = require('oci-objectstorage');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static('public'));

const configFilePath = path.join(__dirname, 'oci-conf', 'config');
const configText = fs.readFileSync(configFilePath, 'utf-8');
const provider = new common.ConfigFileAuthenticationDetailsProvider(configFilePath);
const objectStorageClient = new objectStorage.ObjectStorageClient({
    authenticationDetailsProvider: provider,
});
const upload = multer({ dest: 'uploads/' });
const bucketName = 'thinkoci-bucket';
const region = configText.match(/^region\s*=\s*(.+)$/m)?.[1].trim();

app.post('/upload', upload.single('photo'), async (req, res) => {
    const { id, name } = req.body;
    const file = req.file;

    if (!id || !name || !file) {
        return res.status(400).send('Missing ID, name, or file');
    }

    try {
        const { value: namespace } = await objectStorageClient.getNamespace({});
        const fileName = `${id}-${name}${path.extname(file.originalname)}`;
        const fileStream = fs.createReadStream(file.path);

        await objectStorageClient.putObject({
            namespaceName: namespace,
            bucketName: bucketName,
            objectName: fileName,
            putObjectBody: fileStream,
            contentType: file.mimetype
        });

        fs.unlinkSync(file.path);
        res.status(200).json({ message: 'Uploaded to OCI' });
    } catch (err) {
        console.error('Upload failed:', err);
        if (file && fs.existsSync(file.path)) fs.unlinkSync(file.path);
        res.status(500).send('Upload failed');
    }
});

app.get('/images', async (req, res) => {
    try {
        const { value: namespace } = await objectStorageClient.getNamespace({});
        const response = await objectStorageClient.listObjects({
            namespaceName: namespace,
            bucketName: bucketName
        });

        const files = response.listObjects.objects.map(obj => {
            const [id, rest] = obj.name.split('-', 2);
            const name = rest?.split('.')[0] || '';
            const url = `https://objectstorage.${region}.oraclecloud.com/n/${namespace}/b/${bucketName}/o/${encodeURIComponent(obj.name)}`;

            return { id, name, url };
        });

        res.json(files);
    } catch (err) {
        console.error('List failed:', err);
        res.status(500).send('Failed to list files');
    }
});

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});
