/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

const fs = require('fs').promises;
const path = require('path');
const { google } = require('googleapis');

const CREDENTIALS_PATH = path.join(process.cwd(), 'src/testdata/SellerData/Gmail_Creds/credentials.json');

let queryObject = { userId: 'me' };
let msgId = [];

class GmailAPI {

    // ------------------------------------------------------------
    // ⭐ FUNCTIONS 
    // ------------------------------------------------------------
    
    /**
     * @description Function for create authorised auth client for Gmail API
     * @returns {client}
     */
    async authorize() {
        const content = await fs.readFile(CREDENTIALS_PATH);
        const parsedContent = JSON.parse(content);
        const oauth2Client = new google.auth.OAuth2(
            parsedContent.web.id,
            parsedContent.web.Sec,
            parsedContent.web.redirect_uris[0]
        );
        oauth2Client.setCredentials({
            refresh_token: parsedContent.refresh_tok
        });
        return oauth2Client;
    }
    // ------------------------------------------------------------

    /**
     * @description Get all the labels
     * @param {google.auth.OAuth2} auth An authorized OAuth2 client.
     */
    async getLabels(auth) {
        const gmail = google.gmail({ version: 'v1', auth });
        const res = await gmail.users.labels.list(queryObject);
        const labels = res.data.labels;
        if (!labels || labels.length === 0) {
            throw new Error("Error while fetching the labels of Gmail");
        }
        return labels;
    }
    // ------------------------------------------------------------


    /**
     * @description Get the latest message based on the query
     * @param {google.auth.OAuth2} auth An authorized OAuth2 client.
     * @param {String} query query for filtering messages
     */
    async getMessage(auth, query) {
        queryObject["q"] = query;
        const gmail = google.gmail({ version: 'v1', auth });
        const res = await gmail.users.messages.list(queryObject);
        const messages = res.data.messages;
        if (!messages || messages.length === 0) {
            console.log('No Messages found.');
            return;
        }
        console.log('Messages:');
        messages.forEach((msg) => {
            msgId.push(msg.id);
        });
        console.log(msgId);
        const response = await gmail.users.messages.get({
            userId: 'me',
            id: msgId[0]
        });
        let encodedBody;
        try {
            encodedBody = response.data.payload.parts[0].body.data;
        } catch (e) {
            encodedBody = response.data.payload.body.data;
        }
        let body = Buffer.from(encodedBody, "base64").toString('utf-8');
        if (!response.data) {
            console.log('No Messages Found');
            return;
        }
        await fs.writeFile("./message.txt", body, "utf-8");
    }
    // ------------------------------------------------------------


    /**
     * @description Get the Links starts with "https://seller"
     * @returns links as Array
     */
    async getMessageLink() {
        let links = [];
        let msgData = await fs.readFile("./message.txt", "utf8");
        let msgDataArray = msgData.split(' ').filter(word => word.trim() !== '');
        for (let data of msgDataArray) {
            if (data.includes("https://seller")) {
                let linkSplit = data.split('<');
                let link = linkSplit[1].split('>');
                links.push(link[0]);
            }
        }
        return links;
    }
    // ------------------------------------------------------------


    /**
     * @description Get the Reset Password Link starts with "https://seller"
     * @returns links as Array
     */
    async getResetPasswordLink() {
        let links = [];
        let msgData = await fs.readFile("./message.txt", "utf8");
        let msgDataArray = msgData.split('href=').filter(word => word.trim() !== '');
        for (let data of msgDataArray) {
            if (data.includes("https://seller")) {
                let linkSplit = data.split('"');
                let link = linkSplit[1].split('"');
                links.push(link[0]);
            }
        }
        return links;
    }
    // ------------------------------------------------------------

     /**
     * @description Get the Verify Email Link which contains "https://brandportal"
     * @returns links as Array
     */
     async getVerifyEmailLink() {
        let links = [];
        let msgData = await fs.readFile("./message.txt", "utf8");
        let msgDataArray = msgData.split('href=').filter(word => word.trim() !== '');
        for (let data of msgDataArray) {
            if (data.includes("https://brandportal")) {
                let linkSplit = data.split('"');
                let link = linkSplit[1].split('"');
                links.push(link[0]);
            }
        }
        return links;
    }
    // ------------------------------------------------------------


    /**
     * @description Get the OTP prefixed with "W-"
     * @returns otp as Array
     */
    async getMessageOTP() {
        let otp = [];
        let msgData = await fs.readFile("./message.txt", "utf8");
        let msgDataArray = msgData.match(/W-\S+/g);
        for (let data of msgDataArray) {
            if (data.startsWith("W-")) {
                let otpArray = data.split("W-");
                let otpValue = otpArray[1].split('<')
                otp.push(otpValue[0]);
            }
        }
        return otp;
    }
    // ------------------------------------------------------------


    /**
     * Get the latest message based on the query from the inbox and extract text after "W-"
     * @param {google.auth.OAuth2} auth An authorized OAuth2 client.
     * @param {String} query Query for filtering messages
     * @returns An array of numbers found after "W-" in the latest message
     */
    async getOTP(auth, query) {
        console.log('Fetching Message from Mailbox using API');
        const gmail = google.gmail({ version: 'v1', auth });

        // Fetch the latest message based on the query
        const { data: { messages } } = await gmail.users.messages.list({
            userId: 'me',
            q: query,
            maxResults: 1, // Fetch only the latest message
        });
        if (!messages || messages.length === 0) {
            console.log('No Messages found.');
            return [];
        }
        // Fetch the full message data for the latest message
        const { data: { payload } } = await gmail.users.messages.get({
            userId: 'me',
            id: messages[0].id,
        });

        // Function to extract base64 encoded body
        const getEncodedBody = (parts) => {
            for (const part of parts) {
                if (part.mimeType === 'text/plain' || part.mimeType === 'text/html') {
                    return part.body?.data || '';
                }
                if (part.parts) {
                    const nestedData = getEncodedBody(part.parts);
                    if (nestedData) return nestedData;
                }
            }
            return '';
        };
        let encodedBody = payload.parts ? getEncodedBody(payload.parts) : payload.body?.data;
        if (!encodedBody) {
            console.log('No valid message body found.');
            return [];
        }
        // Decode the base64 encoded body and extract OTPs after "W-"
        const body = Buffer.from(encodedBody, 'base64').toString('utf-8');
        // Removed  HTML tags and line breaks
        const cleanedBody = body.replace(/<\/?[^>]+>/g, '').replace(/\s+/g, ' ');
        // Using regex to find all occurrences of "W-" followed by digits
        return [...cleanedBody.matchAll(/W-\s*(\d+)/g)].map(match => match[1]);
    }
    // ------------------------------------------------------------

}
export default GmailAPI;