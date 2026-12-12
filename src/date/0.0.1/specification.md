# DATE 0.0.1

**Discovery and Aggregation of Temporal Entries**

Alpha version, December 2026

<dl>
<dt>This version</dt>
<dd><a href="https://momentful.io/date/0.0.1/">https://momentful.io/date/0.0.1/</a></dd>
<dt>Latest version</dt>
<dd><a href="https://momentful.io/date/latest/">https://momentful.io/date/latest/</a></dd>
<dt>Editor</dt>
<dd>Yves Sorge (Yoveno GmbH)</dd>
<dt>Repository</dt>
<dd><a href="https://github.com/momentful-io/date-protocol">momentful-io/date-protocol</a></dd>
<dt>Feedback</dt>
<dd><a href="https://github.com/momentful-io/date-protocol/issues">GitHub issues</a></dd>
</dl>

Copyright © 2026 Yoveno GmbH. Available under [CC BY 4.0](LICENSE).

---

## Abstract

DATE is a protocol for publishing and discovering public temporal content on the web, such as calendars, events, schedules and programmes. Publishers describe their content in small JSON documents and list them in a feed. Indexes collect these documents from many Publishers and make them searchable. The content itself remains with the Publisher.

## Status of this document

This is an alpha version. Once published, this version will remain unchanged; later versions may be incompatible. DATE is developed by [Momentful I/O](https://momentful.io/), an open-source initiative that builds open infrastructure for temporal content. This document follows the form of W3C specifications but is not a W3C standard.

## Contents

- [1. Introduction](#1-introduction)
  - [1.1 Background](#11-background)
  - [1.2 How DATE works](#12-how-date-works)
  - [1.3 Example](#13-example)
  - [1.4 Scope](#14-scope)
  - [1.5 Relationship to other standards](#15-relationship-to-other-standards)
- [2. Conformance](#2-conformance)
- [3. Terms](#3-terms)
- [4. Publications](#4-publications)
  - [4.1 Document](#41-document)
  - [4.2 Record](#42-record)
  - [4.3 Identity and revisions](#43-identity-and-revisions)
  - [4.4 Time](#44-time)
  - [4.5 Text and languages](#45-text-and-languages)
  - [4.6 Place and attendance](#46-place-and-attendance)
  - [4.7 Images](#47-images)
  - [4.8 Links to details](#48-links-to-details)
  - [4.9 Relations](#49-relations)
  - [4.10 Extensions](#410-extensions)
  - [4.11 JSON and JSON-LD](#411-json-and-json-ld)
- [5. Service descriptor](#5-service-descriptor)
- [6. Feed](#6-feed)
  - [6.1 Feed pages](#61-feed-pages)
  - [6.2 Order of changes](#62-order-of-changes)
  - [6.3 Reading a feed](#63-reading-a-feed)
  - [6.4 Replacing a feed](#64-replacing-a-feed)
- [7. Removing Publications](#7-removing-publications)
  - [7.1 Withdrawal](#71-withdrawal)
  - [7.2 Deletion from a feed](#72-deletion-from-a-feed)
  - [7.3 Expiry](#73-expiry)
  - [7.4 Decisions of an Index](#74-decisions-of-an-index)
- [8. Search](#8-search)
  - [8.1 Search request](#81-search-request)
  - [8.2 Search response](#82-search-response)
  - [8.3 Access from web applications](#83-access-from-web-applications)
- [9. Submission](#9-submission)
  - [9.1 Request and response](#91-request-and-response)
  - [9.2 Authorization and sources](#92-authorization-and-sources)
  - [9.3 Processing](#93-processing)
- [10. Sources and trust](#10-sources-and-trust)
- [11. Limits and errors](#11-limits-and-errors)
- [12. Security and privacy](#12-security-and-privacy)
- [A. Publishing with little effort](#a-publishing-with-little-effort)
- [B. Files of this specification](#b-files-of-this-specification)
- [C. References](#c-references)

## 1. Introduction

*This section is non-normative.*

### 1.1 Background

Festivals, libraries, clubs and conferences announce their events on their own websites, often with a file for calendar applications. However, there is no common way to discover these files across websites or to track changes. DATE closes this gap.

### 1.2 How DATE works

```text
┌───────────┐       feed       ┌───────┐      search      ┌──────────┐
│ Publisher │ ───────────────▶ │ Index │ ───────────────▶ │ Consumer │
└───────────┘                  └───────┘                  └──────────┘
      │                                                        ▲
      └────────── details, such as an iCalendar file ──────────┘
```

1. A **Publisher** describes each item, such as a calendar or an event, in a small JSON document called a *Publication* and lists its Publications in a feed. A *service descriptor* tells clients where to find the feed.
2. An **Index** reads the feeds of many Publishers. After the initial retrieval, it retrieves only changes.
3. A **Consumer**, such as a mobile app, searches the Index.
4. The Consumer then retrieves the details directly from the Publisher, for example as an iCalendar file.

### 1.3 Example

**Example 1.** A Publication that announces the schedule of a festival:

<!-- example: publication -->
```json
{
  "@context": "https://momentful.io/date/context/0.0.1",
  "type": "Publication",
  "id": "https://publisher.example/date/schedule-2030",
  "publisher": "https://publisher.example/date",
  "revision": 1,
  "updated": "2030-02-01T09:00:00Z",
  "status": "active",
  "record": {
    "structure": "collection",
    "contentTypes": [
      "https://schema.org/Collection",
      "https://momentful.io/date/vocab#Schedule"
    ],
    "name": "Riverside Festival 2030 schedule",
    "url": "https://publisher.example/schedule",
    "representations": [
      {
        "href": "https://publisher.example/schedule.ics",
        "mediaType": "text/calendar",
        "scope": "collection"
      }
    ]
  }
}
```

The `record` describes the schedule: what it is, what it is called and where to find the details. The other members identify the Publication and its version. [Section 4](#4-publications) explains them all.

### 1.4 Scope

DATE is limited to public information. It does not cover private calendars, user accounts, bookings or comments. DATE does not support recurrence rules: each occurrence of a weekly class is published separately. Cryptographic signatures are left to a future version.

### 1.5 Relationship to other standards

DATE builds on existing standards. Its feeds are based on Realtime Paged Data Exchange [[RPDE10]]. Its documents use JSON [[RFC8259]] with a fixed JSON-LD context [[JSON-LD11]], and many of their terms come from Schema.org [[SCHEMA]]. Implementations do not need JSON-LD software.

DATE does not replace formats such as iCalendar [[RFC5545]]. It helps clients discover files in those formats.

## 2. Conformance

Examples, notes and sections marked as non-normative are informative. The rest of this document and the [schemas](#b-files-of-this-specification) are normative.

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are to be interpreted as described in BCP 14 [[RFC2119]] [[RFC8174]] when, and only when, they appear in all capitals.

This specification defines three roles. An application MAY take on more than one role.

| Role | Description |
|---|---|
| Publisher | Publishes its content as Publications. A Publisher MUST provide a service descriptor and a feed. |
| Index | Collects Publications from feeds. An Index that also offers a feed of its own is called an *exporting Index*. |
| Consumer | Searches an Index and retrieves details from Publishers. |

Applications interact through four operations:

| Operation | Client | Server | Request | Response |
|---|---|---|---|---|
| [Descriptor retrieval](#5-service-descriptor) | Index or Consumer | Publisher or Index | GET | DescriptorResponse |
| [Feed retrieval](#6-feed) | Index | Publisher or exporting Index | FeedRequest (GET) | FeedResponse |
| [Search](#8-search) (optional) | Consumer | Index | SearchRequest (GET) | SearchResponse |
| [Submission](#9-submission) (optional) | Publisher or exporting Index | Index | SubmissionRequest (POST) | SubmissionResponse |

Except for submission, all operations are public and require neither authentication nor cookies. A client MUST obtain all URLs from descriptors and responses. It MUST NOT make assumptions about their structure.

## 3. Terms

| Term | Meaning |
|---|---|
| Publication | A JSON document used by a Publisher to announce content, such as a calendar or an event, or to withdraw an earlier announcement |
| Collection | A Publication about something that consists of several parts, such as a calendar or a schedule |
| Entry | A Publication about a single thing, such as an event or a session |
| revision | The version number of a Publication |
| source | A feed or a client from which an Index receives Publications; an Index can receive the same Publication from several sources |
| application | Any software that processes Publications, regardless of its role |

The terms *client*, *server* and *origin* are used as defined in [[RFC9110]]. A *URI* is always an absolute URI as defined in [[RFC3986]].

## 4. Publications

An active Publication describes one thing, such as a calendar, a schedule, an event or a session. It contains the information that is needed to find this thing, and links to its details. A withdrawn Publication only takes back an earlier one (see [section 7.1](#71-withdrawal)).

### 4.1 Document

A Publication is a JSON object with the following members:

| Member | Required | Description | Section |
|---|---|---|---|
| `@context` | Yes | Always `https://momentful.io/date/context/0.0.1` | [4.11](#411-json-and-json-ld) |
| `type` | Yes | Always `Publication` | |
| `id` | Yes | The ID of the Publication, an HTTPS URL | [4.3](#43-identity-and-revisions) |
| `publisher` | Yes | The ID of the Publisher, an HTTPS URL | [4.3](#43-identity-and-revisions) |
| `revision` | Yes | The version number of the Publication | [4.3](#43-identity-and-revisions) |
| `updated` | Yes | The time of the last change, as a timestamp | [4.4](#44-time) |
| `status` | Yes | `active`, or `withdrawn` if the Publisher has withdrawn the Publication | [7.1](#71-withdrawal) |
| `record` | If active | The description of the content | [4.2](#42-record) |
| `expires` | No | The time at which the Publication expires, as a timestamp | [7.3](#73-expiry) |
| `reason` | No | The reason for a withdrawal | [7.1](#71-withdrawal) |
| `extensions` | No | Additional data | [4.10](#410-extensions) |
| `requiredExtensions` | No | The extensions that an application needs to support | [4.10](#410-extensions) |

If an optional member is missing, the Publisher has not provided this information. Publishers MUST NOT use `null` or empty lists instead. Each revision replaces the previous one completely: if a member is missing from the new revision, its old value no longer applies.

### 4.2 Record

The member `record` contains the description of the content, such as a calendar or an event. It is an object with the following members:

| Member | Required | Description | Section |
|---|---|---|---|
| `structure` | Yes | `collection` or `entry` | |
| `contentTypes` | Yes | The types of content, as a list of URIs | |
| `name` | Yes | The name | [4.5](#45-text-and-languages) |
| `url` | Yes | The HTTPS URL of the corresponding web page | |
| `representations` | Yes | Links to machine-readable details | [4.8](#48-links-to-details) |
| `summary` | No | A short description | [4.5](#45-text-and-languages) |
| `time` | No | When it takes place | [4.4](#44-time) |
| `location` | No | Where it takes place | [4.6](#46-place-and-attendance) |
| `virtualLocation` | No | Where people can attend online | [4.6](#46-place-and-attendance) |
| `eventAttendanceMode` | No | How people can attend: in person, online or both | [4.6](#46-place-and-attendance) |
| `eventStatus` | No | The status of an event, as a URI; for example, `https://schema.org/EventCancelled` if it has been cancelled | |
| `defaultLanguage` | No | The preferred language of the texts | [4.5](#45-text-and-languages) |
| `contentLanguages` | No | The languages of the content itself | [4.5](#45-text-and-languages) |
| `keywords` | No | A list of search terms | |
| `topics` | No | A list of URIs that identify topics | |
| `media` | No | Images | [4.7](#47-images) |
| `relations` | No | Relations to other Publications or other resources | [4.9](#49-relations) |
| `subject` | No | A URI that identifies the thing itself | [4.3](#43-identity-and-revisions) |
| `sourceType` | No | The type of content in the Publisher's own system, as a URI | |
| `license` | No | The license of this description, as a URI; it does not apply to linked content | |
| `extensions` | No | Additional data | [4.10](#410-extensions) |

A Publication is either a Collection or an Entry, as stated in `structure`. A Collection does not list its parts. Instead, each part states where it belongs (see [section 4.9](#49-relations)). A Collection MAY have a `time` of its own, and an Entry MAY have none.

The member `contentTypes` identifies the type of content. Publishers SHOULD use established types where appropriate. The most common ones are:

| Content | `structure` | `contentTypes` |
|---|---|---|
| Calendar | `collection` | `https://schema.org/Collection`, `https://momentful.io/date/vocab#Calendar` |
| Event | `entry` | `https://schema.org/Event`, `https://momentful.io/date/vocab#Event` |
| Schedule of a conference or a festival | `collection` | `https://schema.org/Collection`, `https://momentful.io/date/vocab#Schedule` |
| Session of a schedule, such as a talk | `entry` | `https://schema.org/Event`, `https://momentful.io/date/vocab#Session` |
| Programme that each person starts on a date of their choice, such as a course or a training programme | `collection` | `https://schema.org/Collection`, `https://momentful.io/date/vocab#Programme` |

A recurring event is published as several events, each with its own date. A programme has no fixed dates; its units and their timing relative to the start are described in the linked details. Publishers can add more specific types, such as `https://schema.org/Course`.

> **Note:** The type `https://schema.org/Schedule` describes a recurrence rule. It is not the type of a conference schedule.

**Example 2.** The opening of the festival, which is part of the schedule:

<!-- example: publication -->
```json
{
  "@context": "https://momentful.io/date/context/0.0.1",
  "type": "Publication",
  "id": "https://publisher.example/date/opening-2030",
  "publisher": "https://publisher.example/date",
  "revision": 1,
  "updated": "2030-02-01T09:00:00Z",
  "status": "active",
  "record": {
    "structure": "entry",
    "contentTypes": [
      "https://schema.org/Event",
      "https://momentful.io/date/vocab#Session"
    ],
    "name": "Riverside Festival opening",
    "url": "https://publisher.example/opening",
    "time": {
      "kind": "interval",
      "start": "2030-06-14T20:00:00+02:00",
      "end": "2030-06-14T22:00:00+02:00",
      "timezone": "Europe/Berlin"
    },
    "location": {
      "name": "Riverside stage",
      "address": {
        "addressLocality": "Berlin",
        "addressCountry": "DE"
      }
    },
    "relations": [
      {
        "predicate": "https://schema.org/isPartOf",
        "target": "https://publisher.example/date/schedule-2030"
      }
    ],
    "representations": [
      {
        "href": "https://publisher.example/opening.ics",
        "mediaType": "text/calendar",
        "scope": "occurrence"
      }
    ]
  }
}
```

### 4.3 Identity and revisions

A Publication is identified by its `id`, an HTTPS URL chosen by the Publisher. The `id` and the `publisher` MUST have the same origin. The `id` MUST NOT change, even if an event is rescheduled or its description is translated. If an event takes place several times, each occurrence has its own `id`; the record member `subject` can connect the occurrences.

To make IDs easy to compare, `id` and `publisher` MUST be written with a lowercase scheme and host, and without user information, a default port or a fragment. Two IDs are equal only if they are identical, character by character. An `id` always belongs to the same `publisher`; a Publisher that moves to another domain has to use new IDs.

The `revision` is a positive integer that increases with every change of the Publication. It may also increase without a change. A Publisher MUST NOT use the same revision for different content, not even after restoring a backup.

When an application receives a valid Publication, it compares the revision with the highest one that it knows of this Publication:

| Received revision | Action |
|---|---|
| The Publication is unknown | Accept the Publication. |
| Higher than the known one | Replace the known Publication. |
| Lower than the known one | Ignore the received Publication. |
| Equal, with the same content | Ignore the received Publication. |
| Equal, with different content | Reject the received Publication. Do not forward it. |

The comparison only decides which version of the Publication is kept. It does not affect whether a source provides the Publication: a Publication that a source sends counts as provided by it, even with an equal or a lower revision, unless it is rejected. For example, if a Publication returns to a feed with the same revision after a deletion, the feed provides it again.

It does not matter from which source the Publication comes, provided that the source is allowed to provide it (see [section 10](#10-sources-and-trust)). Two versions of a Publication have the same content if their canonical forms are identical, as defined by the JSON Canonicalization Scheme [[RFC8785]]. The member `updated` is for information only; it does not determine which revision is newer.

An application that stores or forwards a Publication MUST leave it unchanged. It may differ only in ways that do not change its canonical form [[RFC8785]], such as white space, the order of object members or the escaping of characters. Information that the application adds, such as the coordinates of an address, is kept separate from the Publication.

An application that stores Publications MUST remember the highest revision of each one permanently, even if it has deleted the Publication itself. Otherwise, an outdated copy could bring old content back.

> **Note:** Two Publishers that describe the same event create two Publications. DATE does not merge them.

### 4.4 Time

The member `time` specifies when something takes place. Its member `kind` determines which other members are present:

| `kind` | Members | Meaning |
|---|---|---|
| `interval` | `start`, `end` | Something with a known start and end, such as a concert |
| `start` | `start` | Something with a known start and an unknown end |
| `instant` | `at` | A single point in time, such as a deadline |
| `date` | `start`, `end` | One or more whole days, such as a festival |

All kinds except `instant` can include the member `timezone`, which contains the name of an IANA time zone [[TZDB]].

**Example 3.** A concert from 20:00 to 22:00:

<!-- example: time -->
```json
{
  "kind": "interval",
  "start": "2030-06-14T20:00:00+02:00",
  "end": "2030-06-14T22:00:00+02:00",
  "timezone": "Europe/Berlin"
}
```

**Example 4.** A festival from 14 to 16 June:

<!-- example: time -->
```json
{
  "kind": "date",
  "start": "2030-06-14",
  "end": "2030-06-17"
}
```

The end is always later than the start and is not part of the time itself. The festival in the example lasts until 16 June inclusive, so its `end` is 17 June.

Timestamps use the format defined in [[RFC3339]], with an uppercase `T` and either a UTC offset or an uppercase `Z`. Years range from 0001 to 9999. Fractions of a second, leap seconds and the offset `-00:00` are not allowed. If a `timezone` is specified, the offsets have to match that time zone. Dates have the form `YYYY-MM-DD`.

DATE does not support recurring or relative times. A Publication without a `time` does not say when something takes place; this does not mean that it is always available. The time of a Collection is never derived from its Entries.

### 4.5 Text and languages

The members `name`, `summary` and `alt` contain text, either as a string or as an object for multilingual text. The member names of such an object are lowercase language tags [[RFC5646]].

**Example 5.** A name in two languages:

<!-- example: nameText -->
```json
{
  "en": "Riverside Festival",
  "de": "Flussfestival"
}
```

Both forms MAY be used in the same Publication. A string does not state its language. In an object, the tag `und` marks a text whose language the Publisher does not know.

All translations are part of the same Publication. A Publisher uses `defaultLanguage` to indicate the preferred language when several are available. If `name` is an object, it MUST contain this language.

The member `contentLanguages` lists the languages of the content itself, such as the language in which a talk is given. These languages are independent of those used in the description.

All text is plain text. An application MUST NOT interpret it as HTML or any other markup language.

### 4.6 Place and attendance

The member `location` describes a physical place. It is an object with at least one of the following members:

| Member | Description |
|---|---|
| `name` | The name of the place (see [section 4.5](#45-text-and-languages)) |
| `address` | The address, an object with at least one of the members `streetAddress`, `postalCode`, `addressLocality`, `addressRegion` and `addressCountry` |
| `geo` | The coordinates, an object with the members `latitude` and `longitude` in decimal degrees (WGS 84) |

All address components are strings, including the postal code, which can contain letters or begin with a zero. The `addressCountry` is an uppercase two-letter country code as defined in ISO 3166-1.

The member `virtualLocation` states where something can be attended online. It is an object with the members `type` (always `VirtualLocation`), `url` (a public HTTPS URL) and, optionally, `name`. An Index MUST NOT retrieve this URL.

The member `eventAttendanceMode` states how people can attend. Its value MUST be one of the following URIs:

| Value | Meaning | Condition |
|---|---|---|
| `https://schema.org/OfflineEventAttendanceMode` | In person | There is no `virtualLocation`. |
| `https://schema.org/OnlineEventAttendanceMode` | Online | There is a `virtualLocation` but no `location`. |
| `https://schema.org/MixedEventAttendanceMode` | In person or online | There are both a `location` and a `virtualLocation`. |

If there is a `virtualLocation`, the `eventAttendanceMode` is required. Without an `eventAttendanceMode`, a Publication does not say how people can attend.

### 4.7 Images

The member `media` is a list of images. Each image is an object with the following members:

| Member | Required | Description |
|---|---|---|
| `role` | Yes | `icon`, `thumbnail` or `banner` |
| `url` | Yes | The HTTPS URL of the image |
| `mediaType` | Yes | The media type, for example `image/png` |
| `width`, `height` | No | The size in pixels |
| `alt` | No | An alternative text (see [section 4.5](#45-text-and-languages)) |

A publicly accessible image may still be protected by copyright. The `license` of the record does not apply to the image.

### 4.8 Links to details

A Publication contains a short description and links to machine-readable documents, such as iCalendar files, for further details. The member `representations` MUST contain at least one such link, and the linked documents MUST be public. A Consumer chooses a supported format and retrieves the document directly. If none of the formats is supported, it can still open the web page specified in `url`.

Each link is an object with the following members:

| Member | Required | Description |
|---|---|---|
| `href` | Yes | The HTTPS URL of the document |
| `mediaType` | Yes | The media type without parameters, for example `text/calendar` |
| `scope` | Yes | What the document contains (see below) |
| `profile` | No | A URI that identifies the format more precisely; useful for `application/json` |
| `language` | No | The language of the document |
| `selector` | No | Where to find the Entry in the document |

There are three values for `scope`:

| `scope` | The document contains |
|---|---|
| `occurrence` | one occurrence of an event |
| `item` | a single thing, which can have several occurrences |
| `collection` | several things, such as all events of a calendar |

If all links of an Entry have the scope `collection`, each of them MUST have a `selector`. Otherwise, a Consumer would not know which part of the document describes the Entry. A `selector` has two members: `profile`, a URI identifying the type of selector, and `value`. An application MUST NOT guess the meaning of a selector whose profile it does not recognize. A link without a `selector` refers to the entire document; an application MUST NOT treat it as a link to the Entry alone.

The documents MAY be located at a different origin; the Publisher remains responsible for the Publication. Indexing and search MUST NOT depend on these documents. To allow web applications to retrieve them, the server SHOULD allow cross-origin requests [[FETCH]].

### 4.9 Relations

The member `relations` connects a Publication with other Publications or other resources. Each relation is an object with two members:

| Member | Description |
|---|---|
| `predicate` | The type of relation, as a URI |
| `target` | The ID of the other Publication, or the URI of something for which there is no Publication |

To state that a Publication belongs to another one, use the predicate `https://schema.org/isPartOf`. For example, a session is part of a schedule, and an event is part of a calendar. In [Example 2](#42-record), the opening is part of the festival's schedule.

A relation has no further effects. A Publication does not inherit anything from the target, such as its place or its license, and it is not removed together with the target. The target may be unknown, withdrawn or expired. A relation is only a statement by the Publisher; it does not prove that the Publisher of the target agrees.

### 4.10 Extensions

A Publication and its `record` can contain additional data in the member `extensions`. Each member name of this object MUST be a URI that identifies the extension. An application ignores extensions that it does not know.

If a Publication cannot be understood without an extension, the Publisher lists its URI in `requiredExtensions`. The extension itself MUST also be present. An Index that does not support a required extension MUST NOT process the Publication. If the Publication appears in a feed, the Index MUST NOT proceed beyond that page. If the Publication was submitted, the Index responds with status 422 and the problem type `unsupported-extension`.

An extension MUST NOT change the meaning of other members. It MUST NOT contain recurrence rules or embed other Publications, calendars or events. Such changes require a new version of DATE.

### 4.11 JSON and JSON-LD

A Publication MUST be a JSON document [[RFC8259]] in UTF-8. It MUST NOT contain members that this specification does not define, except in `extensions`. If an object contains two members with the same name, the document is invalid and MUST be rejected, even if their values are equal. Many JSON parsers do not report such duplicates, so an additional check may be necessary.

Publications are also JSON-LD documents [[JSON-LD11]]: the `@context` assigns a URI to each member. The context is always the same, and other JSON-LD notations are not allowed. An application can therefore treat Publications as ordinary JSON and does not need to load the context.

## 5. Service descriptor

A service descriptor is a JSON document that describes a Publisher or an Index and lists its feeds. Every Publisher and every Index provides one. To add a Publisher to an Index, only the URL of its descriptor is needed. DATE does not prescribe a particular path for it.

A client retrieves the descriptor with a GET request. The server responds with a JSON object (*DescriptorResponse*) and the media type `application/ld+json`. The object has the following members:

| Member | Required | Description |
|---|---|---|
| `@context` | Yes | Always `https://momentful.io/date/context/0.0.1` |
| `type` | Yes | Always `Service` |
| `id` | Yes | The ID of the service, an HTTPS URL |
| `protocolVersion` | Yes | Always `0.0.1` |
| `name` | Yes | The name of the service (see [section 4.5](#45-text-and-languages)) |
| `roles` | Yes | A list that contains `publisher`, `index` or both |
| `profiles` | Yes | The parts of DATE that the service supports |
| `feeds` | For Publishers | The feeds of the service |
| `search` | No | The URL for searches (see [section 8](#8-search)) |
| `submission` | No | The URL for submissions (see [section 9](#9-submission)) |
| `url` | No | The website of the service |
| `coverage` | No | Periods for which the Publications are complete |
| `extensions` | No | Additional data (see [section 4.10](#410-extensions)) |

Each feed is an object with the following members. All of them are required:

| Member | Description |
|---|---|
| `id` | The ID of the feed, an HTTPS URL |
| `url` | The URL of the first page of the feed |
| `epoch` | A UUID that changes when the feed is replaced (see [section 6.4](#64-replacing-a-feed)) |
| `profile` | Always `https://momentful.io/date/profiles/rpde/0.0.1` |
| `minCursor` | Always `0`, because clients can read a feed from the beginning at any time |
| `pollInterval` | The number of seconds that a client has to wait between two checks for changes |

If a service offers several feeds, each of them contains a different selection of Publications.

**Example 6.** The descriptor of a Publisher:

<!-- example: descriptorResponse -->
```json
{
  "@context": "https://momentful.io/date/context/0.0.1",
  "type": "Service",
  "id": "https://publisher.example/date",
  "protocolVersion": "0.0.1",
  "name": "Riverside Festival",
  "roles": [
    "publisher"
  ],
  "profiles": [
    "https://momentful.io/date/profiles/core/0.0.1",
    "https://momentful.io/date/profiles/rpde/0.0.1"
  ],
  "feeds": [
    {
      "id": "https://publisher.example/date/feeds/one",
      "url": "https://publisher.example/date/feeds/one",
      "epoch": "ad8088e0-c182-4b1f-8718-d4d824c78279",
      "profile": "https://momentful.io/date/profiles/rpde/0.0.1",
      "minCursor": 0,
      "pollInterval": 60
    }
  ]
}
```

The `id` of a Publisher's descriptor is the same URL as the `publisher` of its Publications. The descriptor and its feeds have the same origin as this URL, unless an Index explicitly accepts another one.

The list `profiles` MUST contain the profile `core`. It MUST contain each of the other profiles if, and only if, the descriptor contains the corresponding member:

| Profile | Member |
|---|---|
| `https://momentful.io/date/profiles/core/0.0.1` | (always) |
| `https://momentful.io/date/profiles/rpde/0.0.1` | `feeds` |
| `https://momentful.io/date/profiles/search/0.0.1` | `search` |
| `https://momentful.io/date/profiles/submission/0.0.1` | `submission` |

A response can name its profile in a `Link` header with the relation type `profile` [[RFC8288]] [[RFC6906]].

The optional list `coverage` identifies the periods for which Publications are complete. Each element has the members `publisher`, `from`, `until` and `complete`. If `complete` is `true`, the Publisher has published everything it intends to publish for that period. Other events may exist that the Publisher has not made public.

## 6. Feed

A feed lists Publications in the order of their most recent change. A client first reads the entire feed and subsequently retrieves only changes. Feeds are based on Realtime Paged Data Exchange 1.0 [[RPDE10]].

### 6.1 Feed pages

A client retrieves a feed page with a GET request (*FeedRequest*). The server responds with a JSON object (*FeedResponse*) and the media type `application/json`. The object has the following members:

| Member | Description |
|---|---|
| `items` | The Publications that have changed, at most 100 per page |
| `next` | The URL of the next page |
| `license` | The URL of the license or terms that apply to the data in the feed |

Each item has the following members:

| Member | Description |
|---|---|
| `id` | The ID of the Publication. In an `updated` item, it MUST be the same as the `id` in `data`. |
| `kind` | Always `date-publication` |
| `modified` | The position of the change in the feed, a positive integer (see [section 6.2](#62-order-of-changes)) |
| `state` | `updated` or `deleted`; a deleted Publication is no longer part of the feed (see [section 7.2](#72-deletion-from-a-feed)) |
| `data` | The complete Publication; present only if `state` is `updated` |

**Example 7.** A schedule has been updated, and a stage has been deleted from the feed:

<!-- example: feedResponse -->
```json
{
  "items": [
    {
      "id": "https://publisher.example/date/schedule-2030",
      "kind": "date-publication",
      "modified": 101,
      "state": "updated",
      "data": {
        "@context": "https://momentful.io/date/context/0.0.1",
        "type": "Publication",
        "id": "https://publisher.example/date/schedule-2030",
        "publisher": "https://publisher.example/date",
        "revision": 2,
        "updated": "2030-03-01T09:00:00Z",
        "status": "active",
        "record": {
          "structure": "collection",
          "contentTypes": [
            "https://schema.org/Collection",
            "https://momentful.io/date/vocab#Schedule"
          ],
          "name": "Riverside Festival 2030: schedule",
          "url": "https://publisher.example/schedule",
          "representations": [
            {
              "href": "https://publisher.example/schedule.ics",
              "mediaType": "text/calendar",
              "scope": "collection"
            }
          ]
        }
      }
    },
    {
      "id": "https://publisher.example/date/old-stage",
      "kind": "date-publication",
      "modified": 102,
      "state": "deleted"
    }
  ],
  "next": "https://publisher.example/date/feeds/one?afterChangeNumber=102",
  "license": "https://creativecommons.org/licenses/by/4.0/"
}
```

If the Publications in a feed have different licenses, `license` refers to public terms for the feed as a whole. The license of an individual Publication remains in effect.

### 6.2 Order of changes

The value of `modified` determines the position of a change in the feed. RPDE defines two ways to assign it. A feed uses one of them throughout; clients MUST support both.

| | Change number | Timestamp and ID |
|---|---|---|
| Value of `modified` | A number that increases with every change in the feed | The time of the change, as an integer |
| Parameters in the `next` URL | `afterChangeNumber`: the `modified` value of the last item on the page | `afterTimestamp` and `afterId`: the `modified` value and the ID of the last item on the page |
| Items on the next page | Items with a greater `modified` value | Items with a greater `modified` value, and items with the same value and a greater ID |
| Sort order | By `modified` | By `modified`, then by ID, byte by byte |

A request without these parameters returns the first page. A Publication appears in the feed only once, at the position of its latest change. This position is independent of the `revision`.

A server MUST give every change a position after all positions that a client may already have read. With timestamps, this requires some care: a change receives its timestamp when it is made, but becomes visible only when the database transaction has been committed. A client that has read past this timestamp in the meantime would miss the change. A server can avoid this by holding back each change until no other change with the same or an earlier timestamp can follow. For this purpose, it has to know how long it can take at most from assigning a timestamp to committing the transaction, and how precise and well synchronized its clocks are. Change numbers that are assigned before the transaction is committed, such as those of an auto-increment column, have the same problem.

Timestamps can be in seconds, milliseconds or microseconds. `afterChangeNumber` and `afterTimestamp` can also be 0. `afterTimestamp` and `afterId` MUST be used together, and not in combination with `afterChangeNumber`. Each parameter can occur only once. The value of `afterId` is percent-encoded once; a `+` in it represents a plus sign, not a space.

### 6.3 Reading a feed

A client reads a feed as follows:

1. Request the feed URL given in the descriptor.
2. Validate the page, process its items, and save the `next` URL together with the results.
3. Request the `next` URL and repeat step 2 until the last page is reached. The last page has no items, and its `next` URL is identical to the requested URL.
4. To check for changes later, request the `next` URL of the last page again.

**Example 8.** The last page of a feed:

<!-- example: feedResponse -->
```json
{
  "items": [],
  "next": "https://publisher.example/date/feeds/one?afterChangeNumber=102",
  "license": "https://creativecommons.org/licenses/by/4.0/"
}
```

A client MUST read every page through to the last. A page containing only a few items is not necessarily the last page. If a page cannot be retrieved or is invalid, the client MUST NOT proceed to a later page. To avoid missing changes after a failure, a client MUST NOT save the `next` URL before saving the data from that page.

Between two checks for changes, a client MUST wait at least as long as the `pollInterval` in the descriptor. It MUST also respond to these status codes:

| Status | What the client does |
|---|---|
| 429 | Wait as specified by `Retry-After` or, without it, at least as long as the `pollInterval`. If the status occurs again, wait longer each time, up to a limit. |
| 503 | Wait for a random time between 60 and 120 minutes, or longer if specified by `Retry-After`. |
| 404 or 410 | Stop requesting the URL, and retrieve the descriptor again (see [section 6.4](#64-replacing-a-feed)). |

### 6.4 Replacing a feed

A Publisher may need to replace a feed, for example after restoring a database from a backup, or to discard old deletions. The new feed MUST have a different `id`, `url` and `epoch` in the descriptor. The previous URL MUST NOT be reused. Requests to that URL return status 410 with the problem type `resync-required` and the URL of the descriptor.

The new feed contains all current Publications and withdrawals, and all deletions of the last seven days that have not been replaced since. A Publisher MUST NOT announce the new feed before it is complete, and MUST NOT lose changes that are made in the meantime.

A client reads the new feed from the beginning. Previously known revisions remain valid. Once the client reaches the last page, it treats any Publications that appeared in the old feed but are absent from the new one as deleted from the feed. It MUST NOT do so earlier.

> **Note:** RPDE does not define how to replace a feed. This mechanism is specific to DATE.

## 7. Removing Publications

There are three ways to remove a Publication:

| Method | Meaning | How it works |
|---|---|---|
| Withdrawal | The Publisher takes the Publication back everywhere. | A new revision with the status `withdrawn` |
| Deletion from a feed | One feed no longer contains the Publication. Other feeds may still contain it. | A feed item with the state `deleted` |
| Expiry | The Publication is valid only until a certain time. | The member `expires` |

A simple Publisher only needs deletion. Every application MUST respect withdrawals and expiry, and every Index also deletions.

### 7.1 Withdrawal

To withdraw a Publication, the Publisher creates a new revision with the status `withdrawn`. It consists of the members `@context`, `type`, `id`, `publisher`, `revision`, `updated` and `status`, and optionally `reason`, which is `deleted`, `unpublished`, `expired` or `other`. It MUST NOT contain `record`, `expires`, `extensions` or `requiredExtensions`, so that none of the former content remains public.

**Example 9.** The Publisher withdraws the opening:

<!-- example: publication -->
```json
{
  "@context": "https://momentful.io/date/context/0.0.1",
  "type": "Publication",
  "id": "https://publisher.example/date/opening-2030",
  "publisher": "https://publisher.example/date",
  "revision": 2,
  "updated": "2030-02-02T09:00:00Z",
  "status": "withdrawn",
  "reason": "unpublished"
}
```

In a feed, a withdrawal MUST be sent as an `updated` item. Publishers SHOULD keep it in their feed.

An application that keeps a withdrawal as the current version (see [section 4.3](#43-identity-and-revisions)) removes the former content, but MUST keep the withdrawal itself permanently. Otherwise, an outdated copy from another source could bring the content back. With a higher revision, the Publisher can make the Publication available again.

### 7.2 Deletion from a feed

When a feed no longer contains a Publication, the server MUST include a `deleted` item for it and keep this item for at least seven days, unless the Publication returns to the feed earlier. Its `updated` item then replaces the `deleted` item. To discard it after that time, the server has to replace the feed (see [section 6.4](#64-replacing-a-feed)); a client that has not read the feed for a while would otherwise miss the deletion. A Publication that is merely missing from a feed does not count as deleted.

A deletion affects only the feed in which it appears. An Index MUST NOT treat it as a withdrawal and may retain the Publication if it also receives it from another source. If no other source remains, the Index MUST remove the Publication from its search results and its feed.

> **Note:** An event does not have to be removed when it is over or cancelled. For cancelled events, see `eventStatus` in [section 4.2](#42-record).

### 7.3 Expiry

The member `expires` specifies when a Publication expires. This time is later than `updated` and independent of the time at which an event ends.

From that time onwards, an application MUST NOT make the Publication publicly available, whether in search results, on web pages or in feeds. It MUST NOT wait for a further message from the Publisher. Responses MUST NOT be cached beyond the validity of the Publications they contain.

Only a new revision can change or remove the expiry time. Expiry is not a withdrawal: an Index that offers a feed removes an expired Publication from it using a `deleted` item.

### 7.4 Decisions of an Index

An Index can decide not to show a Publication, for example to block unwanted content. The Publication itself does not change: the Index MUST NOT modify it or increase its revision. In its own feed, the Index sends a `deleted` item and, if it shows the Publication again, an `updated` item. Withdrawals remain in the feed.

## 8. Search

An Index can offer a search. The URL is given by the member `search` of its descriptor. A Consumer sends a GET request to this URL (*SearchRequest*), and the Index responds with a list of Publications (*SearchResponse*).

### 8.1 Search request

An Index that offers a search MUST support the following parameters:

| Parameter | Description |
|---|---|
| `q` | Text to search for in names, summaries, keywords and names of places |
| `id` | The ID of a Publication |
| `publisher` | The ID of a Publisher |
| `structure` | `collection` or `entry` |
| `type` | A URI from `contentTypes` |
| `relationPredicate`, `relationTarget` | The predicate and the target of a relation |
| `from`, `until` | The start and end of a time range, as timestamps |
| `dateFrom`, `dateUntil` | The start and end of a time range, as dates |
| `timezone` | The time zone for dates; `UTC` by default |
| `includeUndated` | `true` to include Publications without a `time` in a search for a time range |
| `contentLanguage` | A language from `contentLanguages` |
| `includeUnknownLanguage` | `true` to include Publications without `contentLanguages` in a search for a language |
| `limit` | The number of Publications per page; 20 by default, at most 100 |
| `cursor` | The position of the next page; set by the Index |

All parameters are optional, and each can occur only once. A Publication has to match all filters of the request. URIs are compared character by character.

`relationPredicate` and `relationTarget` MUST be used together. They match if one relation of the Publication has both values. The Index does not have to know the target.

A general `contentLanguage` such as `de` also matches more specific ones such as `de-at`, but not the other way round.

A search can be limited to a time range, either with `from` and `until`, or with `dateFrom` and `dateUntil`. Both parameters of the pair are required, and the end has to be later than the start. The end of the range is not included. Dates refer to days in the time zone that `timezone` specifies. Which Publications match depends on their `time`:

| `kind` | Matches if |
|---|---|
| `interval` | it starts before the end of the range and ends after its start |
| `start` or `instant` | its time is within the range |
| `date` | at least one of its days overlaps the range |
| no `time` | `includeUndated` is `true` |

The days of a Publication are compared with `dateFrom` and `dateUntil` as calendar dates. With `from` and `until`, they are days in the time zone of the Publication or, if it has none, in `timezone`.

If no time range is specified, Publications without a `time` are included.

Parameters are encoded as in HTML forms, so a `+` represents a space. If a request contains unknown, invalid or incomplete parameters, the server responds with status 400 and the problem type `invalid-request`. If nothing matches, the result is empty. The same applies if a Publication has been withdrawn, has expired or is not shown by the Index; the response does not disclose the reason.

### 8.2 Search response

The server responds with a JSON object and the media type `application/ld+json`. The object has the following members:

| Member | Required | Description |
|---|---|---|
| `@context` | Yes | Always `https://momentful.io/date/context/0.0.1` |
| `type` | Yes | Always `SearchPage` |
| `id` | Yes | The URL of this page |
| `asOf` | Yes | The time at which the response was created |
| `timezone` | Yes | The time zone that was used for the search |
| `items` | Yes | The Publications found |
| `next` | No | The URL of the next page, if there is one |

**Example 10.** A search for schedules, before the update in Example 7:

```http
GET /search?type=https%3A%2F%2Fmomentful.io%2Fdate%2Fvocab%23Schedule HTTP/1.1
Host: index.example
Accept: application/ld+json
```

The response:

<!-- example: searchResponse -->
```json
{
  "@context": "https://momentful.io/date/context/0.0.1",
  "type": "SearchPage",
  "id": "https://index.example/search?type=https%3A%2F%2Fmomentful.io%2Fdate%2Fvocab%23Schedule",
  "asOf": "2030-02-01T10:00:00Z",
  "timezone": "UTC",
  "items": [
    {
      "@context": "https://momentful.io/date/context/0.0.1",
      "type": "Publication",
      "id": "https://publisher.example/date/schedule-2030",
      "publisher": "https://publisher.example/date",
      "revision": 1,
      "updated": "2030-02-01T09:00:00Z",
      "status": "active",
      "record": {
        "structure": "collection",
        "contentTypes": [
          "https://schema.org/Collection",
          "https://momentful.io/date/vocab#Schedule"
        ],
        "name": "Riverside Festival 2030 schedule",
        "url": "https://publisher.example/schedule",
        "representations": [
          {
            "href": "https://publisher.example/schedule.ics",
            "mediaType": "text/calendar",
            "scope": "collection"
          }
        ]
      }
    }
  ]
}
```

The response MUST contain only active Publications that the Index shows. Each Publication appears only once, even if it matches the search in several languages.

If the request does not contain `q`, the Publications MUST be sorted by their start, or `at` for an `instant`, and then by their ID, with those without a `time` at the end. Whole days begin at the start of the first day in the time zone of the Publication or, if it has none, in UTC. If the request contains `q`, the Index can sort by relevance; the ID determines the order of Publications that are equally relevant.

A Consumer uses the URL in `next` as it is. As long as the data in the Index does not change, a Publication MUST NOT occur on more than one page. A `cursor` can only be used with the search to which it belongs. With other parameters, the server responds with status 400 and the problem type `invalid-request`. If the cursor has expired, it responds with status 410 and the problem type `search-cursor-expired`.

### 8.3 Access from web applications

An Index that offers a search MUST allow web applications on any website to use it. The responses for its descriptor and its search, including error responses, MUST contain the headers `Access-Control-Allow-Origin: *` and `Access-Control-Expose-Headers: Link, Retry-After`. They MUST NOT allow requests with credentials [[FETCH]].

## 9. Submission

An Index usually learns of a change the next time it reads a feed. If it offers submission, Publishers can also send their changes directly to the Index. An exporting Index can do so on behalf of Publishers. The client MUST still offer a feed, so that the Index can recover revisions that it has missed. Deletions are not recovered in this way (see [section 9.2](#92-authorization-and-sources)).

### 9.1 Request and response

The client sends a JSON object (*SubmissionRequest*) with the media type `application/json` in a POST request. The URL is given by the member `submission` of the descriptor of the Index. The object has the following members:

| Member | Description |
|---|---|
| `profile` | Always `https://momentful.io/date/profiles/submission/0.0.1` |
| `items` | The changes: at least one, at most 100 |

Each item has the following members:

| Member | Description |
|---|---|
| `state` | `updated` or `deleted` |
| `data` | The complete Publication; present only if `state` is `updated` |
| `id` | The ID of the Publication; present only if `state` is `deleted` |

As in a feed, a withdrawal is an `updated` item. A Publication MUST NOT occur more than once in a request.

**Example 11.** The opening is withdrawn, and a stage is deleted:

<!-- example: submissionRequest -->
```json
{
  "profile": "https://momentful.io/date/profiles/submission/0.0.1",
  "items": [
    {
      "state": "updated",
      "data": {
        "@context": "https://momentful.io/date/context/0.0.1",
        "type": "Publication",
        "id": "https://publisher.example/date/opening-2030",
        "publisher": "https://publisher.example/date",
        "revision": 2,
        "updated": "2030-02-02T09:00:00Z",
        "status": "withdrawn",
        "reason": "unpublished"
      }
    },
    {
      "state": "deleted",
      "id": "https://publisher.example/date/old-stage"
    }
  ]
}
```

If the Index accepts the request, it responds with status 200 and a JSON object (*SubmissionResponse*). Its member `results` contains one object for each item, in the same order:

| Member | Description |
|---|---|
| `id` | The ID of the Publication |
| `revision` | The submitted revision; present only if the item was `updated` |
| `result` | One of the following values |

| `result` | Meaning |
|---|---|
| `accepted` | The revision is new to the Index. |
| `duplicate` | The Index already knows the revision. |
| `stale` | The Index already knows a higher revision. |
| `deleted` | The client is no longer a source of the Publication. |

**Example 12.** The response to Example 11:

<!-- example: submissionResponse -->
```json
{
  "results": [
    {
      "id": "https://publisher.example/date/opening-2030",
      "revision": 2,
      "result": "accepted"
    },
    {
      "id": "https://publisher.example/date/old-stage",
      "result": "deleted"
    }
  ]
}
```

### 9.2 Authorization and sources

The Index MUST use HTTPS and identify each client by a Bearer token [[RFC6750]]. It issues the token itself and MUST be able to revoke it. For each client, the Index determines for which Publishers it may submit Publications: a Publisher only for itself, and an exporting Index only for Publishers that have been explicitly allowed.

For the Index, each client is a separate source. Sources MUST NOT affect each other:

- A client becomes a source of a Publication when it submits it as `updated`, even if the result is `duplicate` or `stale`.
- If a client submits a Publication as `deleted`, it is no longer a source. The Publication is not withdrawn and may still have other sources. If the client was not a source, the result is the same.
- Reading a feed has no effect on Publications that clients have submitted.

A Publisher that uses both a feed and submission therefore has to delete a Publication from both, or withdraw it.

### 9.3 Processing

The Index MUST check the entire request before it accepts any part of it. If one item is invalid, is not allowed or contradicts a known revision, the Index rejects the whole request. It MUST NOT respond with status 200 before all changes have been saved. It MUST process the submitted Publications directly, without reading a feed first.

The Index MUST process the requests of a client in the order in which they arrive. If a client does not receive a response, it MUST repeat the request before it submits further changes to the same Publications. Repeating a request does no harm: the Index recognizes revisions that it already knows, and a Publication can be deleted more than once. This assumes that a request does not arrive after a later one.

## 10. Sources and trust

Publications are not signed. Anyone could therefore offer a Publication with any `publisher`. For this reason, an Index accepts a Publication only if its source is allowed to provide it:

- A Publisher may provide only its own Publications, that is, those with its own ID as the `publisher`.
- Another Index may provide only Publications of Publishers that have been explicitly allowed.

Because the descriptor, feeds and IDs of a Publisher have the same origin, HTTPS ensures that they come from that Publisher. Between Indexes, there is no such assurance: an Index that has been compromised could forge the Publications that it forwards.

An Index can read the feeds of other Indexes and offer their Publications in its own feed. It assigns its own positions and MUST NOT copy the `modified` values of another feed. A Publication gets a new position only if it changes, appears or disappears, not each time that the Index receives it. Otherwise, Indexes that read each other's feeds would send the same Publications back and forth forever.

## 11. Limits and errors

The following limits apply. The [schemas](#b-files-of-this-specification) specify additional limits.

| Subject | Limit |
|---|---|
| Publication | 65,536 bytes in canonical form [[RFC8785]], 16 levels of nesting |
| FeedResponse, SubmissionRequest | 100 items, 1,048,576 bytes in canonical form, 2,097,152 bytes as transferred, 19 levels of nesting |
| SearchResponse | 100 Publications, 18 levels of nesting |
| All other documents | 16 levels of nesting |
| `name` and `alt` | 256 characters per language |
| `summary` | 2,000 characters per language |
| Languages per text | 16 |
| `contentTypes` and `representations` | 8 each |
| `keywords` | 32, with up to 64 characters each |
| `topics` | 32 |
| `relations` | 32, all different |
| `media` | 4 |
| URIs | 2,048 characters |
| URLs of feed and search pages | 8,000 ASCII characters |
| Search parameter `q` | 512 characters |
| Search parameter `cursor` | 2,048 bytes after decoding |
| `revision`, `modified` and all other integers | 9,007,199,254,740,991 (2<sup>53</sup> − 1) |

Characters are Unicode code points. Each JSON object and each JSON array is a level of nesting, including the outermost one.

An application MUST accept valid documents within these limits and reject documents that exceed them. It MUST NOT shorten anything to make it fit. Since white space outside of strings does not count towards the size in canonical form, the size as transferred is limited as well. It is the size of the body after decoding any content coding, such as gzip. If the URL of a search page would become too long, the server MUST reject the request with status 400.

Error responses SHOULD use the Problem Details format [[RFC9457]]. Their `type` is `https://momentful.io/date/problems/`, followed by one of these names:

| Status | Name | Meaning |
|---|---|---|
| 400 | `invalid-request` | The request is invalid. |
| 401 | `unauthenticated` | The Bearer token is missing or invalid. |
| 403 | `publisher-not-allowed` | The client is not allowed to submit Publications of this Publisher. |
| 404 | `not-found` | There is nothing at this URL. |
| 409 | `revision-conflict` | The same revision is known with different content. |
| 410 | `resync-required` | The feed has been replaced. The member `descriptor` contains the URL of the descriptor. |
| 410 | `search-cursor-expired` | The search has to be started again. |
| 413 | `payload-too-large` | The request is too large. |
| 415 | `unsupported-media-type` | The media type of the request is not supported. |
| 422 | `invalid-publication` | A submitted Publication is invalid. |
| 422 | `unsupported-extension` | A required extension is not supported. |
| 429 | `rate-limited` | The client has sent too many requests. |
| 503 | `temporarily-unavailable` | The server cannot process the request at the moment. |

**Example 13.** A feed has been replaced:

<!-- example: problem -->
```json
{
  "type": "https://momentful.io/date/problems/resync-required",
  "title": "Feed replaced",
  "status": 410,
  "descriptor": "https://publisher.example/date"
}
```

Clients identify errors by their `type` or status; the accompanying text is intended for human readers. Error responses MUST NOT contain credentials or internal information such as stack traces.

## 12. Security and privacy

**Only public information.** All information published through DATE is public. Publications MUST NOT contain private information, such as user accounts, attendee lists or access rights. URLs and other data in a Publication or descriptor MUST NOT contain credentials. Bearer tokens MUST NOT appear in URLs or log files.

**Secure connections.** Services MUST use HTTPS; unencrypted connections are allowed only for local testing. An application that retrieves URLs MUST limit the time, the size of the response and the number of redirects. It MUST prevent access to internal systems, even if a domain name or a redirect leads there.

**Untrusted content.** An application MUST NOT automatically retrieve or execute anything that a Publication merely names, such as types, predicates, profiles, selectors or other JSON-LD contexts. DATE does not verify that a Publication is true, in particular if its Publisher describes the events of others. Every Index therefore has to decide which Publishers it trusts.

**Remaining copies.** An Index no longer shows a Publication that has been withdrawn or has expired, or that no source provides any more. However, copies outside its control may continue to exist.

## A. Publishing with little effort

*This appendix is non-normative.*

This appendix describes a simple way to publish content with DATE. All it takes is a Publication, a descriptor and a feed.

**Create a Publication.** To start with, a single Collection that links to an existing calendar file is enough, as in [Example 1](#13-example). Individual events can be added later. Every Publication needs an ID: an HTTPS URL on the Publisher's own domain that never changes, for example one that contains the ID from the database. There does not have to be a page at this URL.

**Create a descriptor.** The descriptor can be a static file, as in [Example 6](#5-service-descriptor). It changes only when the address of the feed or other information in it changes. Make sure that the server sends it with the media type `application/ld+json` and without a redirect.

**Create a feed.** Many systems store when a record was last changed. In this case, the method *Timestamp and ID* is a good choice, because a single database query returns a page of the feed:

```sql
SELECT publication_id, changed_at, is_public, name, url
FROM publication
WHERE was_public
  AND changed_at < :safe_time
  AND (changed_at > :after_timestamp
       OR (changed_at = :after_timestamp AND publication_id > :after_id))
ORDER BY changed_at, publication_id
LIMIT 100;
```

Here, `publication_id` is the complete ID, compared byte by byte, and `changed_at` is an integer that serves both as `modified` and as the revision. `was_public` is set when a record becomes public for the first time and is never reset. Public records become `updated` items, all others become `deleted` items. For the first page, omit the condition in parentheses. If there are no rows, the `next` URL is the URL that was requested. Otherwise, it contains `changed_at` and `publication_id` of the last row:

```text
https://publisher.example/date/feeds/one?afterTimestamp=1898672400&afterId=https%3A%2F%2Fpublisher.example%2Fdate%2Fopening-2030
```

There are four things to keep in mind:

- Every change to a Publication has to increase `changed_at`, even if the change occurs in another table, such as the venue table, and even if two changes happen within the same second.
- `:safe_time` is a time shortly before now, so that no change is missed (see [section 6.2](#62-order-of-changes)). The difference has to be longer than the time from setting `changed_at` to the end of the transaction. For example, if no transaction can take longer than 30 seconds, one minute is enough, even if the server clocks differ by a few seconds. A time limit for requests alone does not ensure this, because a transaction can still be committed after it.
- Thanks to `was_public`, records that have never been public do not appear in the feed, because even an ID may reveal something.
- A page may contain at most 1,048,576 bytes (see [section 11](#11-limits-and-errors)). If Publications are large, stop adding items before this limit, and build the `next` URL from the last item on the page.

**Keep track of deletions.** Records that are no longer public remain in the feed as `deleted` items. The simplest approach is to retain them indefinitely, since discarding them requires replacing the feed. If records are deleted immediately, store their IDs and deletion times in a separate table and include them in the query.

**Check the result.** Validate the documents against the [schemas](#b-files-of-this-specification), and follow the feed from the first page to the last.

## B. Files of this specification

| File | Content |
|---|---|
| [contexts/date-0.0.1.jsonld](contexts/date-0.0.1.jsonld) | The JSON-LD context `https://momentful.io/date/context/0.0.1` |
| [vocab/date-0.0.1.jsonld](vocab/date-0.0.1.jsonld) | The terms that DATE defines, `https://momentful.io/date/vocab` |
| [schemas/date.schema.json](schemas/date.schema.json) | All definitions as a JSON Schema [[JSON-SCHEMA]] |
| [schemas/publication.schema.json](schemas/publication.schema.json) | Publication |
| [schemas/descriptor-response.schema.json](schemas/descriptor-response.schema.json) | DescriptorResponse |
| [schemas/feed-response.schema.json](schemas/feed-response.schema.json) | FeedResponse |
| [schemas/search-response.schema.json](schemas/search-response.schema.json) | SearchResponse |
| [schemas/submission-request.schema.json](schemas/submission-request.schema.json) | SubmissionRequest |
| [schemas/submission-response.schema.json](schemas/submission-response.schema.json) | SubmissionResponse |

The URL of a schema is `https://momentful.io/date/schemas/0.0.1/` followed by the file name. The schemas describe the structure of the documents but cannot validate every rule in this specification.

## C. References

### Normative references

| Name | Standard |
|---|---|
| [FETCH] | [Fetch Standard: CORS protocol](https://fetch.spec.whatwg.org/#http-cors-protocol) |
| [JSON-LD11] | [JSON-LD 1.1](https://www.w3.org/TR/json-ld11/) |
| [JSON-SCHEMA] | [JSON Schema 2020-12](https://json-schema.org/draft/2020-12) |
| [RFC2119] | [Key words for use in RFCs to indicate requirement levels](https://www.rfc-editor.org/rfc/rfc2119.html) |
| [RFC3339] | [Date and time on the internet: timestamps](https://www.rfc-editor.org/rfc/rfc3339.html) |
| [RFC3986] | [Uniform Resource Identifier (URI): generic syntax](https://www.rfc-editor.org/rfc/rfc3986.html) |
| [RFC5646] | [Tags for identifying languages](https://www.rfc-editor.org/rfc/rfc5646.html) |
| [RFC6750] | [The OAuth 2.0 authorization framework: Bearer token usage](https://www.rfc-editor.org/rfc/rfc6750.html) |
| [RFC6906] | [The "profile" link relation type](https://www.rfc-editor.org/rfc/rfc6906.html) |
| [RFC8174] | [Ambiguity of uppercase vs lowercase in RFC 2119 key words](https://www.rfc-editor.org/rfc/rfc8174.html) |
| [RFC8259] | [The JavaScript Object Notation (JSON) data interchange format](https://www.rfc-editor.org/rfc/rfc8259.html) |
| [RFC8288] | [Web linking](https://www.rfc-editor.org/rfc/rfc8288.html) |
| [RFC8785] | [JSON Canonicalization Scheme (JCS)](https://www.rfc-editor.org/rfc/rfc8785.html) |
| [RFC9110] | [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html) |
| [RFC9457] | [Problem details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457.html) |
| [RPDE10] | [Realtime Paged Data Exchange 1.0](https://openactive.io/realtime-paged-data-exchange/1.0/) |
| [SCHEMA] | [Schema.org](https://schema.org/) |
| [TZDB] | [Time Zone Database](https://www.iana.org/time-zones) |

### Informative references

| Name | Standard |
|---|---|
| [RFC5545] | [Internet Calendaring and Scheduling Core Object Specification (iCalendar)](https://www.rfc-editor.org/rfc/rfc5545.html) |

[FETCH]: https://fetch.spec.whatwg.org/#http-cors-protocol
[JSON-LD11]: https://www.w3.org/TR/json-ld11/
[JSON-SCHEMA]: https://json-schema.org/draft/2020-12
[RFC2119]: https://www.rfc-editor.org/rfc/rfc2119.html
[RFC3339]: https://www.rfc-editor.org/rfc/rfc3339.html
[RFC3986]: https://www.rfc-editor.org/rfc/rfc3986.html
[RFC5545]: https://www.rfc-editor.org/rfc/rfc5545.html
[RFC5646]: https://www.rfc-editor.org/rfc/rfc5646.html
[RFC6750]: https://www.rfc-editor.org/rfc/rfc6750.html
[RFC6906]: https://www.rfc-editor.org/rfc/rfc6906.html
[RFC8174]: https://www.rfc-editor.org/rfc/rfc8174.html
[RFC8259]: https://www.rfc-editor.org/rfc/rfc8259.html
[RFC8288]: https://www.rfc-editor.org/rfc/rfc8288.html
[RFC8785]: https://www.rfc-editor.org/rfc/rfc8785.html
[RFC9110]: https://www.rfc-editor.org/rfc/rfc9110.html
[RFC9457]: https://www.rfc-editor.org/rfc/rfc9457.html
[RPDE10]: https://openactive.io/realtime-paged-data-exchange/1.0/
[SCHEMA]: https://schema.org/
[TZDB]: https://www.iana.org/time-zones
