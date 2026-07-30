const Settings = require('../models/Settings');
const ApiError = require('../utils/ApiError');

class SettingsService {
  async getSettings() {
    return await Settings.getSingleton();
  }

  async updateSettings(data) {
    const settings = await Settings.getSingleton();
    
    // Only allow updating certain fields
    const allowedFields = ['siteName', 'tagline', 'heroHeading', 'contact', 'social', 'seo', 'stats', 'footerText', 'isMaintenanceMode'];
    
    allowedFields.forEach(field => {
      if (data[field] !== undefined) {
        settings[field] = data[field];
      }
    });

    return await settings.save();
  }
}

module.exports = new SettingsService();
