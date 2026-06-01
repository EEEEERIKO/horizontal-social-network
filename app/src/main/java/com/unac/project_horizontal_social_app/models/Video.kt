package com.unac.project_horizontal_social_app.models

data class Video(
    val id: String,
    val title: String,
    val filmmaker: String,
    val avatar: String,
    val thumbnail: String,
    val views: String,
    val likes: String,
    val duration: String,
    val verified: Boolean
)
