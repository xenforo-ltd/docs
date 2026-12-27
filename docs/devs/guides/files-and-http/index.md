---
title: Files, images and HTTP
description: Handle uploads, process images and make outbound HTTP requests from an add-on.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

An add-on often has to take in a file, shrink an image or ask another service for data. XenForo has a class for each of these jobs, and it follows the board's own settings: where files are stored, which image library to use and how to reach the internet. This section is for add-on developers. Use these classes rather than PHP's own functions, so that your add-on works on boards that are set up differently from yours.

The three jobs often meet. A member uploads a picture, you check it, make a thumbnail, and store both. Or a member enters a URL, and you download what's there. In each case, you work on a temporary file on the server first, and store the result through [the abstracted file system](../../concepts/data/file-system.md), which can be the server's disk or remote storage.

## Files from members

- [Handle file uploads](./handle-file-uploads.md): a form with one file for a particular purpose, such as a cover image
- [Add an attachment handler](../content/allow-attachments.md): files that belong to a message, uploaded from the editor

## Images

- [Resize and manipulate images](./resize-images.md): make thumbnails, crop, rotate and convert

## Other servers

- [Make outbound HTTP requests](./make-http-requests.md): call an API, or fetch a URL that a member entered

## Related

- [The abstracted file system](../../concepts/data/file-system.md): the `data://` and `internal-data://` locations
- [Create a job](../jobs-and-commands/create-a-job.md): do slow work in the background, outside the visitor's request
- [Make an add-on work on XenForo Cloud](../add-ons/support-xenforo-cloud.md)
- [Security in add-ons](../../concepts/architecture/security.md)
