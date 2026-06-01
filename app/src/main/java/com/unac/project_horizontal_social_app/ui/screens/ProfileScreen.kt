package com.unac.project_horizontal_social_app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.unac.project_horizontal_social_app.ui.components.GlassCard
import com.unac.project_horizontal_social_app.ui.theme.*

@Composable
fun ProfileScreen() {
    var autoplay by remember { mutableStateOf(true) }
    var hdQuality by remember { mutableStateOf(true) }
    var notifications by remember { mutableStateOf(true) }
    var profileVisible by remember { mutableStateOf(true) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(bottom = 100.dp)
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 16.dp)
    ) {
        Spacer(modifier = Modifier.height(64.dp))

        // Header
        GlassCard(modifier = Modifier.fillMaxWidth()) {
            Column(modifier = Modifier.padding(24.dp)) {
                Text("Settings", color = Color.White, fontSize = 32.sp, fontWeight = FontWeight.Bold)
                Text("Manage your account and preferences", color = White70, fontSize = 14.sp)
            }
        }

        Spacer(modifier = Modifier.height(24.dp))

        // Account Section
        SettingsSection(title = "Account") {
            SettingsItem(icon = Icons.Default.Email, label = "Email", value = "user@example.com")
            SettingsItem(icon = Icons.Default.Lock, label = "Password")
            SettingsItem(icon = Icons.Default.Delete, label = "Delete Account", destructive = true)
        }

        Spacer(modifier = Modifier.height(24.dp))

        // Preferences Section
        SettingsSection(title = "Preferences") {
            SettingsToggle(
                label = "Autoplay Videos",
                description = "Automatically play videos when scrolling",
                checked = autoplay,
                onCheckedChange = { autoplay = it }
            )
            SettingsToggle(
                label = "HD Quality",
                description = "Use high definition for video playback",
                checked = hdQuality,
                onCheckedChange = { hdQuality = it }
            )
            SettingsToggle(
                label = "Notifications",
                description = "Receive updates about messages",
                checked = notifications,
                onCheckedChange = { notifications = it }
            )
        }

        Spacer(modifier = Modifier.height(24.dp))

        // Privacy Section
        SettingsSection(title = "Privacy") {
            SettingsToggle(
                label = "Profile Visibility",
                description = "Allow others to view your profile",
                checked = profileVisible,
                onCheckedChange = { profileVisible = it }
            )
            SettingsItem(icon = Icons.Default.Block, label = "Blocked Users", value = "0")
        }

        Spacer(modifier = Modifier.height(24.dp))

        // About Section
        SettingsSection(title = "About") {
            SettingsItem(icon = Icons.Default.Info, label = "App Version", value = "1.0.0")
            SettingsItem(icon = Icons.Default.Description, label = "Terms of Service")
            SettingsItem(icon = Icons.Default.PrivacyTip, label = "Privacy Policy")
        }

        Spacer(modifier = Modifier.height(32.dp))
    }
}

@Composable
fun SettingsSection(title: String, content: @Composable ColumnScope.() -> Unit) {
    GlassCard(modifier = Modifier.fillMaxWidth()) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(
                text = title,
                color = Orange400,
                fontSize = 18.sp,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(bottom = 12.dp)
            )
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                content()
            }
        }
    }
}

@Composable
fun SettingsItem(
    icon: ImageVector,
    label: String,
    value: String? = null,
    destructive: Boolean = false,
    onClick: () -> Unit = {}
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clickable { onClick() }
            .padding(vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = if (destructive) Color.Red else White70,
                modifier = Modifier.size(20.dp)
            )
            Spacer(modifier = Modifier.width(12.dp))
            Text(
                text = label,
                color = if (destructive) Color.Red else Color.White,
                fontSize = 16.sp,
                fontWeight = FontWeight.Medium
            )
        }
        Row(verticalAlignment = Alignment.CenterVertically) {
            if (value != null) {
                Text(text = value, color = White50, fontSize = 14.sp, modifier = Modifier.padding(end = 8.dp))
            }
            Icon(
                imageVector = Icons.Default.ChevronRight,
                contentDescription = null,
                tint = if (destructive) Color.Red.copy(alpha = 0.5f) else White50,
                modifier = Modifier.size(20.dp)
            )
        }
    }
}

@Composable
fun SettingsToggle(
    label: String,
    description: String,
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Text(text = label, color = Color.White, fontSize = 16.sp, fontWeight = FontWeight.Medium)
            Text(text = description, color = White50, fontSize = 12.sp)
        }
        Switch(
            checked = checked,
            onCheckedChange = onCheckedChange,
            colors = SwitchDefaults.colors(
                checkedThumbColor = Color.White,
                checkedTrackColor = Orange500,
                uncheckedThumbColor = White50,
                uncheckedTrackColor = White10
            )
        )
    }
}
