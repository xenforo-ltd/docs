---
title: Connect to Elasticsearch over HTTPS
description: Encrypt the connection between your board and its search server, and choose how XenForo checks the server's certificate.
type: how-to
covers:
  - acp-task:XFES:configure-https
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

Use HTTPS to encrypt what your board and its Elasticsearch server send each other, which includes the server's password and the text of private content. Do this when the server accepts only `https://` connections, or when it's on a different machine from your board. You need to be an administrator with the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Turn on HTTPS on the search server itself. See [Elastic's security guide](https://www.elastic.co/docs/deploy-manage/security) or the [OpenSearch documentation](https://docs.opensearch.org/latest/).
- Find out who issued its certificate, the file that proves the server is the one it claims to be. If it wasn't a public certificate authority, such as Let's Encrypt, you need the authority's own certificate: a file, often ending in `.crt` or `.pem`.
- Have the rest of the [connection details](./connect-to-elasticsearch.md) ready, including the password and index name.

## Steps

1. If the certificate is from a private authority, copy the authority's certificate to the server that runs your board. Put it in a folder that visitors can't open in a browser, where PHP can read it.

2. In the [admin control panel](../../../running/system/admin-control-panel/index.md), go to **Setup > Enhanced search**, and select **Reconfigure** if the button is there.

3. Fill in the whole form, as in [Connect XenForo to Elasticsearch](./connect-to-elasticsearch.md). Enter the host name that the certificate was issued for, without `https://`.

4. Select **Use HTTPS connection**, then choose one of these:

   | Choice | When to use it |
   | --- | --- |
   | **Enable SSL certificate verification** | A public authority issued the certificate. XenForo checks it against the list of authorities that comes with XenForo, not your server's own list. If you saved one of the other two choices before, this one doesn't replace it: see [Undo the change](#undo-the-change). |
   | **Use a custom bundle for SSL certificate verification** | A private authority issued it. In **Path to custom bundle**, enter the full path of the file from step 1, such as `/etc/ssl/certs/search-ca.pem`. |
   | **Disable SSL certificate verification** | Only for a short test. The connection is encrypted, but XenForo doesn't check which server it's talking to, so another machine could pose as it and read the password. To turn checking back on afterward, see [Undo the change](#undo-the-change). |

5. Select **Test settings**. If XenForo can't confirm the certificate, it says "A connection could not be made to the Elasticsearch server."

6. Check the server and index name, then select **Save**. If the index is the one you already used, you don't need to rebuild it, although XenForo's message says that you must. Otherwise, [build the index](./build-the-search-index.md).

## Check that it worked

Go to **Setup > Enhanced search**. **Elasticsearch server** starts with `https://`, and **Version** shows a version number.

## Undo the change

Select **Reconfigure**, enter the details again, and leave **Use HTTPS connection** clear. The search server must accept `http://` connections.

To start checking the certificate again after you turned verification off, or to stop using a custom bundle, choose **Use a custom bundle for SSL certificate verification**, even if a public authority issued it. For a public authority, enter the full path of `src/XF/Http/ca-bundle.crt` in your board's folder, which is the list that comes with XenForo.

## Related

- [Elasticsearch connection and indexing errors](./connection-and-indexing-errors.md)
- [Outgoing request settings in config.php](../../../installing/config/outgoing-requests.md): if you've set `sslVerify` there, it replaces XenForo's own list of authorities
- [Elasticsearch requirements](./elasticsearch-requirements.md)
