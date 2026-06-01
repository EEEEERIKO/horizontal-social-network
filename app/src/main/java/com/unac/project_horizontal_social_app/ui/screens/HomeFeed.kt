package com.unac.project_horizontal_social_app.ui.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import com.unac.project_horizontal_social_app.models.Video
import com.unac.project_horizontal_social_app.ui.theme.*

val FEATURED_VIDEOS = listOf(
    Video("1", "Northern Lights: A Celestial Journey", "Emma Larsson", "https://i.pravatar.cc/150?img=1", "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200&h=675&fit=crop", "4.2M", "342K", "12:45", true),
    Video("2", "Tokyo After Dark: Neon Dreams", "Kenji Nakamura", "https://i.pravatar.cc/150?img=2", "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&h=675&fit=crop", "3.8M", "298K", "8:32", true),
    Video("3", "Patagonia: Edge of the World", "Carlos Rodriguez", "https://i.pravatar.cc/150?img=3", "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&h=675&fit=crop", "5.1M", "412K", "15:20", true)
)

val TRENDING_VIDEOS = listOf(
    Video("4", "Urban Symphony: City in Motion", "Lisa Chen", "https://i.pravatar.cc/150?img=4", "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=450&fit=crop", "1.9M", "156K", "6:18", false),
    Video("5", "Ocean Depths: Underwater Ballet", "Marcus Johnson", "https://i.pravatar.cc/150?img=5", "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=450&fit=crop", "2.3M", "189K", "10:42", true),
    Video("6", "Desert Mirage: Golden Hour", "Aisha Patel", "https://i.pravatar.cc/150?img=6", "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&h=450&fit=crop", "1.6M", "132K", "7:55", false)
)

@Composable
fun HomeFeed() {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(bottom = 100.dp), // Space for nav bar
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(24.dp)
    ) {
        item {
            SectionHeader(title = "Featured This Week", subtitle = "Handpicked cinematic excellence")
            Spacer(modifier = Modifier.height(16.dp))
            LazyRow(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                items(FEATURED_VIDEOS) { video ->
                    VideoCard(video = video, modifier = Modifier.width(300.dp))
                }
            }
        }

        item {
            SectionHeader(title = "Trending Now", subtitle = "Most watched this week")
            Spacer(modifier = Modifier.height(16.dp))
            LazyRow(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                items(TRENDING_VIDEOS) { video ->
                    VideoCard(video = video, modifier = Modifier.width(260.dp))
                }
            }
        }

        item {
            Text(
                text = "Explore Categories",
                color = Color.White,
                fontSize = 20.sp,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(vertical = 16.dp)
            )
            LazyRow(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                items(listOf("Cinematic", "Travel", "Documentary", "Aerial", "Nature")) { category ->
                    CategoryCard(category)
                }
            }
        }
    }
}

@Composable
fun SectionHeader(title: String, subtitle: String) {
    Column {
        Text(text = title, color = Color.White, fontSize = 24.sp, fontWeight = FontWeight.Bold)
        Text(text = subtitle, color = White70, fontSize = 14.sp)
    }
}

@Composable
fun VideoCard(video: Video, modifier: Modifier = Modifier) {
    Column(modifier = modifier.clickable { /* Play Video */ }) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .aspectRatio(16f / 9f)
                .clip(RoundedCornerShape(16.dp))
                .border(1.dp, White10, RoundedCornerShape(16.dp))
        ) {
            AsyncImage(
                model = video.thumbnail,
                contentDescription = video.title,
                modifier = Modifier.fillMaxSize(),
                contentScale = ContentScale.Crop
            )
            
            // Duration Badge
            Box(
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .padding(8.dp)
                    .background(Color.Black.copy(alpha = 0.8f), RoundedCornerShape(4.dp))
                    .padding(horizontal = 6.dp, vertical = 2.dp)
            ) {
                Text(text = video.duration, color = Color.White, fontSize = 10.sp)
            }

            // Play Button Overlay
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(Color.Black.copy(alpha = 0.2f)),
                contentAlignment = Alignment.Center
            ) {
                Box(
                    modifier = Modifier
                        .size(48.dp)
                        .background(Orange500.copy(alpha = 0.9f), CircleShape),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(Icons.Default.PlayArrow, null, tint = Color.White)
                }
            }
        }

        Spacer(modifier = Modifier.height(12.dp))

        Row(verticalAlignment = Alignment.Top) {
            AsyncImage(
                model = video.avatar,
                contentDescription = null,
                modifier = Modifier
                    .size(36.dp)
                    .clip(CircleShape)
                    .border(1.dp, White20, CircleShape)
            )
            Spacer(modifier = Modifier.width(12.dp))
            Column {
                Text(
                    text = video.title,
                    color = Color.White,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis
                )
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(text = video.filmmaker, color = White70, fontSize = 13.sp)
                    if (video.verified) {
                        Spacer(modifier = Modifier.width(4.dp))
                        Icon(Icons.Default.CheckCircle, null, tint = Orange500, modifier = Modifier.size(14.dp))
                    }
                }
                Text(text = "${video.views} views • ${video.likes} likes", color = White50, fontSize = 12.sp)
            }
        }
    }
}

@Composable
fun CategoryCard(category: String) {
    Box(
        modifier = Modifier
            .size(100.dp)
            .clip(RoundedCornerShape(16.dp))
            .background(Brush.linearGradient(listOf(White10, Color.Transparent)))
            .border(1.dp, White10, RoundedCornerShape(16.dp)),
        contentAlignment = Alignment.Center
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Box(
                modifier = Modifier
                    .size(40.dp)
                    .background(White10, CircleShape),
                contentAlignment = Alignment.Center
            ) {
                // Placeholder for category icon
            }
            Spacer(modifier = Modifier.height(8.dp))
            Text(text = category, color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.Medium)
        }
    }
}
