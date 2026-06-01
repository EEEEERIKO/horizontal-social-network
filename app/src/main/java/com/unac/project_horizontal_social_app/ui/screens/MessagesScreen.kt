package com.unac.project_horizontal_social_app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import com.unac.project_horizontal_social_app.ui.components.GlassCard
import com.unac.project_horizontal_social_app.ui.theme.*

data class Conversation(
    val id: String,
    val name: String,
    val avatar: String,
    val lastMessage: String,
    val timestamp: String,
    val unreadCount: Int,
    val isOnline: Boolean,
    val role: String
)

val mockConversations = listOf(
    Conversation("1", "Sofia Chen", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop", "The cinematography samples look amazing! When can we schedule a call?", "2m ago", 3, true, "Director"),
    Conversation("2", "Marcus Williams", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop", "Thanks for the quick response. I'll send over the script today.", "1h ago", 1, true, "Producer"),
    Conversation("3", "Elena Rodriguez", "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop", "Your portfolio is exactly what we're looking for on this project.", "3h ago", 0, false, "Cinematographer"),
    Conversation("4", "James Park", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop", "Would you be available for a shoot in Vancouver next month?", "5h ago", 2, true, "Director"),
    Conversation("5", "Amara Okafor", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop", "Let's finalize the equipment list for the documentary.", "1d ago", 0, false, "Producer")
)

@Composable
fun MessagesScreen() {
    var searchQuery by remember { mutableStateOf("") }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(bottom = 100.dp) // Space for nav bar
            .padding(horizontal = 16.dp)
    ) {
        Spacer(modifier = Modifier.height(64.dp))
        
        // Header
        GlassCard(modifier = Modifier.fillMaxWidth()) {
            Column(modifier = Modifier.padding(24.dp)) {
                Text("Messages", color = Color.White, fontSize = 32.sp, fontWeight = FontWeight.Bold)
                Text("Direct conversations with filmmakers", color = White70, fontSize = 14.sp)
            }
        }

        Spacer(modifier = Modifier.height(24.dp))

        // Search Bar
        GlassCard(modifier = Modifier.fillMaxWidth()) {
            TextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("Search conversations...", color = White50) },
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

        Spacer(modifier = Modifier.height(24.dp))

        // Conversations List
        LazyColumn(
            verticalArrangement = Arrangement.spacedBy(12.dp),
            contentPadding = PaddingValues(bottom = 24.dp)
        ) {
            val filtered = mockConversations.filter { it.name.contains(searchQuery, ignoreCase = true) }
            items(filtered) { conversation ->
                ConversationItem(conversation)
            }
            
            if (filtered.isEmpty()) {
                item {
                    Box(modifier = Modifier.fillMaxWidth().padding(top = 48.dp), contentAlignment = Alignment.Center) {
                        Text("No conversations found", color = White50)
                    }
                }
            }
        }
    }
}

@Composable
fun ConversationItem(conversation: Conversation) {
    GlassCard(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier
                .padding(16.dp)
                .fillMaxWidth(),
            verticalAlignment = Alignment.Top,
            horizontalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // Avatar with Online status
            Box {
                AsyncImage(
                    model = conversation.avatar,
                    contentDescription = null,
                    modifier = Modifier
                        .size(56.dp)
                        .clip(CircleShape)
                        .border(2.dp, White20, CircleShape),
                    contentScale = ContentScale.Crop
                )
                if (conversation.isOnline) {
                    Box(
                        modifier = Modifier
                            .size(14.dp)
                            .clip(CircleShape)
                            .background(Color.Green)
                            .border(2.dp, Slate950, CircleShape)
                            .align(Alignment.BottomEnd)
                    )
                }
            }

            Column(modifier = Modifier.weight(1f)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column {
                        Text(
                            text = conversation.name,
                            color = Color.White,
                            fontSize = 18.sp,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = conversation.role,
                            color = White50,
                            fontSize = 12.sp
                        )
                    }
                    Text(
                        text = conversation.timestamp,
                        color = White50,
                        fontSize = 12.sp
                    )
                }
                
                Spacer(modifier = Modifier.height(8.dp))
                
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = conversation.lastMessage,
                        color = White70,
                        fontSize = 14.sp,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f)
                    )
                    if (conversation.unreadCount > 0) {
                        Box(
                            modifier = Modifier
                                .padding(start = 8.dp)
                                .size(24.dp)
                                .clip(CircleShape)
                                .background(Orange500),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = conversation.unreadCount.toString(),
                                color = Color.White,
                                fontSize = 12.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                }
            }
        }
    }
}
