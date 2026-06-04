# 🔧 Fix Publisher Error - Azure DevOps Extension

## 🚨 **The Issue**
The error "Publisher ID 'YourPublisherName' provided in the extension manifest should match the publisher ID under which you are trying to publish this extension" occurs because:

1. The publisher name in `vss-extension.json` doesn't exist in Azure DevOps Marketplace
2. You don't have permissions to publish under that publisher name

## ✅ **Solution Options**

### **Option 1: Create Your Own Publisher (Recommended)**

1. **Go to Visual Studio Marketplace Publisher Management**:
   ```
   https://marketplace.visualstudio.com/manage
   ```

2. **Sign in** with your Azure DevOps account

3. **Create new publisher**:
   - Click "Create publisher"
   - **Publisher ID**: `AniketTiwari` (I've updated your manifest to this)
   - **Display name**: `Aniket Tiwari`
   - **Description**: `Developer creating AI-powered Azure DevOps extensions`
   - **Email**: Your email address
   - **Website**: (optional)

4. **Save** the publisher profile

### **Option 2: Use Alternative Publisher Name**

If you prefer a different publisher name, update the manifest:

**Simple options:**
- `aniket-dev`
- `at-extensions` 
- `aniket-tiwari`
- `your-company-name`

## 🔄 **Re-package Extension**

After setting up the publisher, re-create the extension package:

```bash
# Build the extension
npm run build

# Create new package with correct publisher
tfx extension create --manifest-globs vss-extension.json
```

This will create: `AniketTiwari.ai-pr-reviewer-1.0.0.vsix`

## 📋 **Step-by-Step Fix**

1. ✅ **Publisher updated** in manifest to `AniketTiwari`
2. ⏳ **Create publisher account** at https://marketplace.visualstudio.com/manage
3. ⏳ **Re-build extension** with new publisher name
4. ⏳ **Upload new .vsix file** to Azure DevOps

## 🎯 **Alternative: Private Extension**

If you only need this for your organization (not public marketplace):

1. **Use any publisher name** in the manifest
2. **Upload directly to your Azure DevOps organization**
3. **Extension will work privately** without marketplace registration

## 🔗 **Useful Links**

- **Publisher Management**: https://marketplace.visualstudio.com/manage
- **Extension Publishing Guide**: https://docs.microsoft.com/en-us/azure/devops/extend/publish/overview
- **Marketplace Publisher FAQ**: https://docs.microsoft.com/en-us/azure/devops/extend/publish/publicize

---

**Next step: Create the publisher account, then I'll help you re-package the extension! 🚀**
