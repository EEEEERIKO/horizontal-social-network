package com.unac.project_horizontal_social_app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Surface
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.dp
import com.unac.project_horizontal_social_app.ui.components.NavTab
import com.unac.project_horizontal_social_app.ui.components.NavigationBar
import com.unac.project_horizontal_social_app.ui.screens.*
import com.unac.project_horizontal_social_app.ui.theme.*

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            ProjectHorizontalSocialAppTheme {
                MainContent()
            }
        }
    }
}

@Composable
fun MainContent() {
    var activeTab by remember { mutableStateOf(NavTab.Home) }

    Surface(
        modifier = Modifier.fillMaxSize(),
        color = Slate950
    ) {
        Box(modifier = Modifier.fillMaxSize()) {
            // Cinematic Background with Gradients
            CinematicBackground()

            // Main Content with Transitions
            Box(modifier = Modifier.fillMaxSize()) {
                AnimatedContent(
                    targetState = activeTab,
                    transitionSpec = {
                        (fadeIn() + slideInVertically { it / 2 })
                            .togetherWith(fadeOut() + slideOutVertically { -it / 2 })
                    },
                    label = "ScreenTransition"
                ) { tab ->
                    when (tab) {
                        NavTab.Home -> HomeFeed()
                        NavTab.Discovery -> DiscoveryScreen()
                        NavTab.Upload -> UploadScreen(onComplete = { activeTab = NavTab.Home })
                        NavTab.Messages -> MessagesScreen()
                        NavTab.Profile -> ProfileScreen()
                    }
                }
            }

            // Navigation Bar
            Box(
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .fillMaxWidth()
            ) {
                // Bottom gradient fade
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(160.dp)
                        .background(
                            brush = Brush.verticalGradient(
                                colors = listOf(Color.Transparent, Slate950.copy(alpha = 0.8f), Slate950)
                            )
                        )
                        .align(Alignment.BottomCenter)
                )
                
                NavigationBar(
                    activeTab = activeTab,
                    onTabChange = { activeTab = it }
                )
            }
        }
    }
}

@Composable
fun CinematicBackground() {
    Box(modifier = Modifier.fillMaxSize()) {
        // Main Dark Gradient
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    brush = Brush.linearGradient(
                        colors = listOf(Slate950, Slate900, Slate950)
                    )
                )
        )

        // Subtle Grid Pattern
        Canvas(modifier = Modifier.fillMaxSize().graphicsLayer { alpha = 0.02f }) {
            val stepSize = 50.dp.toPx()
            for (x in 0..size.width.toInt() step stepSize.toInt()) {
                drawLine(
                    color = Color.White,
                    start = Offset(x.toFloat(), 0f),
                    end = Offset(x.toFloat(), size.height),
                    strokeWidth = 1f
                )
            }
            for (y in 0..size.height.toInt() step stepSize.toInt()) {
                drawLine(
                    color = Color.White,
                    start = Offset(0f, y.toFloat()),
                    end = Offset(size.width, y.toFloat()),
                    strokeWidth = 1f
                )
            }
        }
    }
}
