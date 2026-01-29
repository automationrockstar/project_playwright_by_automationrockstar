/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

const path = require("path");

const fileUploadElement = 'input[type="file"]';
const fileUploadElement1 = 'input[id="file-uploader"]';
let parentDir = path.join(__dirname, "../");

class FileDrop {

  // ------------------------------------------------------------
  // ⭐ FUNCTIONS 
  // ------------------------------------------------------------
    
  async uploadFile(page, fileName) {
    const filePath = parentDir + "/testdata/" + fileName;
    await this.upload(page, fileUploadElement, filePath);
  }
  // ------------------------------------------------------------

  async uploadFitmentFile(page, fileName) {
    const filePath = parentDir + "/testdata/" + fileName;
    await this.upload(page, fileUploadElement1, filePath);
  }
  // ------------------------------------------------------------

  async upload(page, uploadLoc, filePath) {
    const fieldLocator = typeof uploadLoc === "string"
      ? page.locator(uploadLoc)
      : uploadLoc;
    path.resolve(__dirname, filePath);
    await fieldLocator.setInputFiles(filePath);
  }
  // ------------------------------------------------------------

  async downloadFile(page, downloadedFilePath) {
    const download = await page.waitForEvent("download");
    await download.saveAs(downloadedFilePath);
  }
  // ------------------------------------------------------------

  async uploadFileForButtonElement(page, uploadLoc, filePath) {
    const fileChooserPromise = page.waitForEvent('filechooser');
    const locator = typeof uploadLoc === 'string' ? page.locator(uploadLoc) : uploadLoc;
    await locator.first().click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(filePath);
    await page.waitForTimeout(15000);
  }
  // ------------------------------------------------------------

}

module.exports =  FileDrop;
