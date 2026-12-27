---
title: Amazon S3 settings in config.php
description: The config.php settings that store XenForo's public files in Amazon S3 or compatible storage.
type: reference
covers:
  - config:XFAws:s3-data-storage
  - config:XFAws:s3-internal-data-storage
  - config:XFAws:spaces-and-compatible
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings tell XenForo to keep files in Amazon S3 or a service that works the same way. They go in `src/config.php`, a file on your server: see [Edit config.php](../../installing/config/edit-config-php.md). To set up storage from the start, follow [Store files in Amazon S3](./store-files-in-amazon-s3.md). [Remote file storage with Amazon S3](./index.md) explains what the storage is for.

## Storage settings

Each `fsAdapters` entry replaces one folder on the server.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['fsAdapters']['data']` | Not set | Stores public files, such as avatars and thumbnails, in a bucket instead of the `data` folder. |
| `$config['fsAdapters']['internal-data']` | Not set | Replaces the `internal_data` folder, which holds private files. This manual doesn't cover storing them remotely. If you don't set it, they stay on your server. |
| `$config['externalDataUrl']` | `'data'` | The web address browsers load public files from. Change it whenever you set `$config['fsAdapters']['data']`. |

[File settings in config.php](../../installing/config/file-storage.md) covers the other storage entries.

## Values in the entry

The value of the `data` entry is a function that returns an `AwsS3Adapter`, the code that saves and reads the files:

```php
$config['fsAdapters']['data'] = function () use ($s3)
{
    return new \League\Flysystem\AwsS3v3\AwsS3Adapter($s3(), '<bucket>', 'data');
};
```

| Value, in order | Example | What it is |
| --- | --- | --- |
| Connection | `$s3()` | The function that holds the [connection settings](#connection-settings). |
| Bucket | `'<bucket>'` | The bucket's name. Use a bucket that holds only these public files. |
| Folder | `'data'` | The folder in the bucket that holds the files. It can be left out to use the top level of the bucket. |

`externalDataUrl` must lead to that folder, with no `/` at the end.

XenForo uploads these files with the `public-read` access control list (ACL), a label that lets anyone read them, so the bucket must accept it. See [Store files in Amazon S3](./store-files-in-amazon-s3.md#before-you-start).

## Connection settings

These go in the list you give to `\Aws\S3\S3Client`:

```php
$s3 = function ()
{
    return new \Aws\S3\S3Client([
        'credentials' => [
            'key' => '<access-key-id>',
            'secret' => '<secret-access-key>',
        ],
        'region' => '<region>',
    ]);
};
```

| Setting | Default | What it is |
| --- | --- | --- |
| `credentials` | Any Amazon credentials set up on the server | The ID (`key`) and secret (`secret`) of an access key from the storage service. |
| `region` | Any Amazon region set up on the server | The code of the region your bucket is in, such as `eu-west-2`. |
| `endpoint` | Amazon's address for the region | The address of the service. Set it only for services other than Amazon. |
| `use_path_style_endpoint` | `false` | Where the bucket's name goes. `false` puts it before the service's address, as in `https://<bucket>.storage.example.com`. `true` puts it after, as in `https://storage.example.com/<bucket>`, which some services need. |
| `request_checksum_calculation` | `'when_supported'` | Whether each upload includes a value that the service can check it against. Use `'when_required'` if your service rejects uploads that have one. |

The access key needs permission to list the bucket's contents, to read, save and delete files, and to read and set each file's access. Amazon's names for these are `s3:ListBucket`, `s3:GetObject`, `s3:PutObject`, `s3:DeleteObject`, `s3:GetObjectAcl` and `s3:PutObjectAcl`. Give it access to this bucket only: anyone who can read `config.php` can use the key.

## Other storage services

For DigitalOcean Spaces or another service that works like Amazon S3, add `endpoint` to the connection settings. Don't include the bucket's name in it. Then set `externalDataUrl` to the bucket's own address. The `fsAdapters` entry doesn't change. This example is for Spaces:

```php
$s3 = function ()
{
    return new \Aws\S3\S3Client([
        'credentials' => [
            'key' => '<access-key-id>',
            'secret' => '<secret-access-key>',
        ],
        'region' => '<region>',
        'endpoint' => 'https://<region>.digitaloceanspaces.com',
    ]);
};

$config['externalDataUrl'] = 'https://<bucket>.<region>.digitaloceanspaces.com/data';
```

The service must accept the `public-read` ACL. DigitalOcean lists what Spaces supports in its [S3 compatibility reference](https://docs.digitalocean.com/products/spaces/reference/s3-compatibility/). For any other service, use the endpoint and region in its own instructions.

## Related

- [Store files in Amazon S3](./store-files-in-amazon-s3.md)
- [Move existing files to remote storage](./move-existing-files.md)
- [File settings in config.php](../../installing/config/file-storage.md)
