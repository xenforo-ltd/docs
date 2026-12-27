---
title: Set up friendly URLs
description: Configure web server rewrite rules and turn on full friendly URLs.
type: how-to
covers:
  - acp-task:XF:setup-friendly-urls
replaces:
  - /manual/configuration/friendly-urls
  - /manual/configuration/options-list/friendly-urls
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

Friendly URLs are page addresses without `index.php?` in them. A [thread](../../concepts/content/threads-and-posts.md) at `https://example.com/index.php?threads/welcome.1/` moves to `https://example.com/threads/welcome.1/`. They're off on a new board, because your web server has to be told to pass these addresses to XenForo first. You need access to your server's files or settings, and the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Back up any web server configuration file before you change it.
- Find out which web server software you have: Apache, LiteSpeed, nginx or IIS. Your host can tell you. The [admin control panel dashboard](../../running/system/admin-control-panel/read-the-dashboard.md) may also show it as **Server software**, under **Server environment report**, which needs the **View server information** admin permission.

## Steps

Set up the web server first, then turn on the option. If you turn on the option first, the links on your board lead to "not found" errors until the server is ready.

### Set up Apache or LiteSpeed

XenForo's download includes the rules in a file named `.htaccess`, which Apache and LiteSpeed read.

1. Look for `.htaccess` in your board's main folder, next to `index.php`. File managers and FTP programs often hide files whose names start with a dot, so turn on hidden files.
2. If it isn't there, copy `htaccess.txt`, from the same folder, to a file named `.htaccess`.

The server also needs the `mod_rewrite` module, and must allow `.htaccess` files to set rewrite rules. If the test below fails, ask your host about both.

### Set up nginx

1. In the `server` block for your board, add these blocks. If there's already a `location /` block, replace it.

   ```nginx
   location / {
       try_files $uri $uri/ /index.php?$args;
   }

   location ^~ /internal_data/ {
       internal;
   }

   location ^~ /src/ {
       internal;
   }
   ```

   The first block sends addresses that aren't real files to XenForo. The other two stop visitors opening private files, because nginx ignores the `.htaccess` files that protect those folders on Apache. If your board is in a folder, such as `/community`, put it in front of the paths `/`, `/index.php`, `/internal_data/` and `/src/`, so that they read `/community/`, `/community/index.php` and so on.

2. On the server, test the configuration, then reload nginx:

   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   ```

### Set up IIS

:::warning[Unconfirmed]
These rules do the same job as the ones XenForo supplies for Apache, but haven't been tested on IIS with XenForo 2.3. Keep a copy of your existing `web.config` file.
:::

1. Install Microsoft's [URL Rewrite module](https://www.iis.net/downloads/microsoft/url-rewrite).

2. In your board's main folder, create a file named `web.config`. If you already have one, add the `security`, `rewrite` and `httpErrors` sections to it.

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <configuration>
     <system.webServer>
       <security>
         <requestFiltering>
           <hiddenSegments>
             <add segment="internal_data" />
             <add segment="src" />
           </hiddenSegments>
         </requestFiltering>
       </security>
       <rewrite>
         <rules>
           <rule name="XenForo friendly URLs" stopProcessing="true">
             <match url="^(data/|js/|styles/|install/|favicon\.ico|crossdomain\.xml|robots\.txt)" negate="true" />
             <conditions>
               <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
               <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
             </conditions>
             <action type="Rewrite" url="index.php" />
           </rule>
         </rules>
       </rewrite>
       <httpErrors existingResponse="PassThrough" />
     </system.webServer>
   </configuration>
   ```

   The `security` section stops visitors opening private files, because IIS ignores the `.htaccess` files that protect the `internal_data` and `src` folders on Apache. It uses IIS's [request filtering](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/security/requestfiltering/hiddensegments/), which is part of a default installation. The `rewrite` section sends addresses that aren't real files to XenForo.

### Test the server, then turn on friendly URLs

1. Open `<board-url>/help/`, with your board's address in place of `<board-url>`, such as `https://example.com/help/`. You should see your board's **Help** page. If you see an error, don't go on: see [Friendly URLs return "not found"](../../troubleshooting/access/friendly-urls-not-found.md).
2. In the admin control panel, go to **Setup > Options > Search engine optimization (SEO)**.
3. Select **Use full friendly URLs**, then select **Save**.

## Check that it worked

Open your board and select a forum or thread. Its address no longer contains `index.php?`. Old links to forums, threads and members still work: XenForo redirects them to the new address.

Then check that the private folders are blocked. Open `<board-url>/src/addons/XF/addon.json` and `<board-url>/internal_data/index.html`. Both should show an error. If the first shows text or the second a blank page, visitors can open private files: go back to the steps for your web server, or ask your host.

## Undo the change

Clear **Use full friendly URLs** and save. Leave the web server rules in place, so that friendly links people have already shared keep working.

## Related

- [Friendly URLs return "not found"](../../troubleshooting/access/friendly-urls-not-found.md)
- [Search engine optimization (SEO) options](../../reference/options/search-engine-optimization.md): other options that change addresses, and IndexNow, which needs friendly URLs
- [Create a route filter](../../running/communication-and-seo/search-engines/create-a-route-filter.md): change a word in your board's addresses, such as `threads`
- [Change your board's domain or folder](../back-up-and-move/change-url.md)
