---
name: "Tidkula"
slug: "tidkula"
summary: "Discover temporal content across decentralized publishers."
order: 2
layout: base.njk
title: Tidkula
subtitle: Discover temporal content
logo: tidkula
draft: false
---
Tidkula is the discovery layer within Momentful I/O. Its name comes from the Swedish word for “time ball”: a visible signal historically used in harbors to help sailors set their ships’ clocks. Inspired by this idea of making temporal information publicly accessible, Tidkula helps people discover content across independent publishers.

Tidkula collects temporal content from independent publishers that offer a [DATE](/date/) feed, such as websites built with [Calendify](/calendify/), and makes it searchable. Similar to a package registry or app directory, it helps people find relevant content and connect with its sources. Content remains hosted and maintained by its publishers. Anyone can operate their own Tidkula instance. Reading the feeds of other instances, so that discovery itself can remain decentralized, is planned for later versions.

Tidkula consists of two open-source components: [Tidkula Core](https://github.com/momentful-io/tidkula-core), a Symfony bundle that collects, stores and searches the content, and [Tidkula UI](https://github.com/momentful-io/tidkula-ui), a web application for searching and browsing it. Version 0.0.1 is an experimental alpha version. A public instance is available at [app.tidkula.org](https://app.tidkula.org/).
