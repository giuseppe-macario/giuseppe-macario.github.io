---
title: "OutputReplacedError"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L25-L34"
---

An error that occurred after the produced file had already been put in the destination, in place of the file that was there, if any.

```swift
nonisolated struct OutputReplacedError: LocalizedError
```

## Overview

If the destination was the file already produced by the experiment, that file no longer exists: whoever receives this error must not leave the experiment with the measurements and analyses of the previous file.

## Properties

### <a id="filename" href="#filename">`fileName`</a>

```swift
let fileName: String
```

The name of the replaced file.

### <a id="underlying" href="#underlying">`underlying`</a>

```swift
let underlying: Error
```

The error that interrupted the job.

### <a id="errordescription" href="#errordescription">`errorDescription`</a>

```swift
var errorDescription: String? { get }
```
