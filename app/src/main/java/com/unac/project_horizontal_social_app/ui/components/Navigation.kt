package com.unac.project_horizontal_social_app.ui.components

import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.blur
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.unac.project_horizontal_social_app.ui.theme.*

enum class NavTab(val label: String, val icon: ImageVector) {
    Home("Home", Icons.Default.Home),
    Discovery("Discovery", Icons.Default.Search),
    Upload("Upload", Icons.Default.Add),
    Messages("Messages", Icons.Default.Email),
    Profile("Profile", Icons.Default.Person)
}

@Composable
fun NavigationBar(
    activeTab: NavTab,
    onTabChange: (NavTab) -> Unit
) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 24.dp, vertical = 24.dp)
            .height(80.dp),
        contentAlignment = Alignment.Center
    ) {
        // Liquid glass background
        Box(
            modifier = Modifier
                .fillMaxSize()
                .clip(RoundedCornerShape(32.dp))
                .background(
                    brush = Brush.horizontalGradient(
                        colors = listOf(White10, White20, White10)
                    )
                )
                .border(1.dp, White20, RoundedCornerShape(32.dp))
                .blur(20.dp)
        )

        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.SpaceAround,
            verticalAlignment = Alignment.CenterVertically
        ) {
            NavTab.values().forEach { tab ->
                val isActive = activeTab == tab
                
                Column(
                    modifier = Modifier
                        .weight(1f)
                        .clickable { onTabChange(tab) },
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    val scale by animateFloatAsState(if (isActive) 1.2f else 1f)
                    val glowAlpha by animateFloatAsState(if (isActive) 0.2f else 0f)

                    Box(contentAlignment = Alignment.Center) {
                        if (isActive) {
                            Box(
                                modifier = Modifier
                                    .size(48.dp)
                                    .background(Orange500.copy(alpha = glowAlpha), CircleShape)
                                    .blur(16.dp)
                            )
                        }

                        Box(
                            modifier = Modifier
                                .size(40.dp)
                                .scale(scale)
                                .clip(RoundedCornerShape(12.dp))
                                .background(
                                    if (isActive) Brush.linearGradient(listOf(Orange400, Orange600))
                                    else Brush.linearGradient(listOf(Color.Transparent, Color.Transparent))
                                ),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = tab.icon,
                                contentDescription = tab.label,
                                tint = if (isActive) Color.White else White70,
                                modifier = Modifier.size(20.dp)
                            )
                        }
                    }

                    if (isActive) {
                        Text(
                            text = tab.label,
                            color = Orange400,
                            fontSize = 10.sp,
                            modifier = Modifier.padding(top = 4.dp)
                        )
                    }
                }
            }
        }
    }
}
