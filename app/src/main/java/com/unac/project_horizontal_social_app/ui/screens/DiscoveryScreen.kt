package com.unac.project_horizontal_social_app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import com.unac.project_horizontal_social_app.ui.components.GlassCard
import com.unac.project_horizontal_social_app.ui.theme.*

data class Filmmaker(
    val id: String,
    val name: String,
    val avatar: String,
    val followers: String,
    val verified: Boolean
)

val CATEGORIES = listOf("All", "Cinematic", "Travel", "Documentary", "Portrait", "Commercial", "Music Video", "Wedding", "Nature")

val TRENDING_FILMMAKERS = listOf(
    Filmmaker("1", "Sarah Chen", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200", "125K", true),
    Filmmaker("2", "Marcus Rodriguez", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200", "89K", true),
    Filmmaker("3", "Yuki Tanaka", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200", "156K", true)
)

@Composable
fun DiscoveryScreen() {
    var searchQuery by remember { mutableStateOf("") }
    var selectedCategory by remember { mutableStateOf("All") }

    LazyColumn(
        modifier = Modifier.fillMaxSize().padding(bottom = 100.dp),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(24.dp)
    ) {
        // Search Bar
        item {
            GlassCard(modifier = Modifier.fillMaxWidth().padding(top = 16.dp)) {
                TextField(
                    value = searchQuery,
                    onValueChange = { searchQuery = it },
                    modifier = Modifier.fillMaxWidth(),
                    placeholder = { Text("Search filmmakers, videos...", color = White50) },
                    leadingIcon = { Icon(Icons.Default.Search, null, tint = White70) },
                    colors = TextFieldDefaults.colors(
                        focusedContainerColor = Color.Transparent,
                        unfocusedContainerColor = Color.Transparent,
                        focusedIndicatorColor = Color.Transparent,
                        unfocusedIndicatorColor = Color.Transparent,
                        focusedTextColor = Color.White,
                        unfocusedTextColor = Color.White
                    )
                )
            }
        }

        // Categories
        item {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(CATEGORIES) { category ->
                    val isSelected = selectedCategory == category
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(20.dp))
                            .background(if (isSelected) Orange500 else White10)
                            .border(1.dp, if (isSelected) Orange400 else White20, RoundedCornerShape(20.dp))
                            .clickable { selectedCategory = category }
                            .padding(horizontal = 20.dp, vertical = 8.dp)
                    ) {
                        Text(text = category, color = Color.White, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                    }
                }
            }
        }

        // Trending Filmmakers
        item {
            Text("Trending Filmmakers", color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.Bold)
            Spacer(modifier = Modifier.height(16.dp))
            LazyRow(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                items(TRENDING_FILMMAKERS) { filmmaker ->
                    FilmmakerCard(filmmaker)
                }
            }
        }

        // Featured (Reusing VideoCard from HomeFeed if available or redefined)
        item {
            Text("Featured This Week", color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.Bold)
            Spacer(modifier = Modifier.height(16.dp))
            // Reusing logic or defining small grid
        }
    }
}

@Composable
fun FilmmakerCard(filmmaker: Filmmaker) {
    GlassCard(modifier = Modifier.width(140.dp)) {
        Column(
            modifier = Modifier.padding(16.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            AsyncImage(
                model = filmmaker.avatar,
                contentDescription = null,
                modifier = Modifier.size(64.dp).clip(CircleShape).border(2.dp, White20, CircleShape),
                contentScale = ContentScale.Crop
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(text = filmmaker.name, color = Color.White, fontSize = 14.sp, fontWeight = FontWeight.Bold, maxLines = 1)
            Text(text = "${filmmaker.followers} followers", color = White70, fontSize = 12.sp)
        }
    }
}
