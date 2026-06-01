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
import androidx.compose.material.icons.filled.CloudUpload
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.unac.project_horizontal_social_app.ui.components.ButtonVariant
import com.unac.project_horizontal_social_app.ui.components.GlassButton
import com.unac.project_horizontal_social_app.ui.components.GlassCard
import com.unac.project_horizontal_social_app.ui.theme.*

enum class UploadStep { DROP, DETAILS, METADATA, PUBLISH }

@Composable
fun UploadScreen(onComplete: () -> Unit) {
    var currentStep by remember { mutableStateOf(UploadStep.DROP) }
    var title by remember { mutableStateOf("") }
    var description by remember { mutableStateOf("") }
    var selectedTags by remember { mutableStateOf(setOf<String>()) }
    var uploading by remember { mutableStateOf(false) }
    var progress by remember { mutableFloatStateOf(0f) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(bottom = 100.dp)
            .verticalScroll(rememberScrollState())
            .padding(24.dp)
    ) {
        // Progress Stepper
        UploadStepper(currentStep)

        Spacer(modifier = Modifier.height(32.dp))

        when (currentStep) {
            UploadStep.DROP -> DropZone { currentStep = UploadStep.DETAILS }
            UploadStep.DETAILS -> DetailsForm(
                title = title,
                onTitleChange = { title = it },
                description = description,
                onDescriptionChange = { description = it },
                onBack = { currentStep = UploadStep.DROP },
                onNext = { currentStep = UploadStep.METADATA }
            )
            UploadStep.METADATA -> MetadataForm(
                selectedTags = selectedTags,
                onToggleTag = { tag ->
                    selectedTags = if (selectedTags.contains(tag)) selectedTags - tag else selectedTags + tag
                },
                onBack = { currentStep = UploadStep.DETAILS },
                onNext = { currentStep = UploadStep.PUBLISH }
            )
            UploadStep.PUBLISH -> PublishScreen(
                title = title,
                tags = selectedTags.toList(),
                uploading = uploading,
                progress = progress,
                onPublish = {
                    uploading = true
                    // Simulate upload
                    progress = 0.5f 
                    onComplete()
                },
                onBack = { currentStep = UploadStep.METADATA }
            )
        }
    }
}

@Composable
fun UploadStepper(currentStep: UploadStep) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        UploadStep.entries.forEachIndexed { index, step ->
            val isActive = step == currentStep
            val isCompleted = step < currentStep

            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Box(
                    modifier = Modifier
                        .size(40.dp)
                        .clip(CircleShape)
                        .background(if (isActive) Orange500 else if (isCompleted) Orange500.copy(alpha = 0.3f) else White10)
                        .border(1.dp, if (isActive) Orange400 else White20, CircleShape),
                    contentAlignment = Alignment.Center
                ) {
                    Text(text = (index + 1).toString(), color = Color.White, fontWeight = FontWeight.Bold)
                }
                Text(text = step.name.lowercase(), color = if (isActive) Color.White else White50, fontSize = 10.sp, modifier = Modifier.padding(top = 4.dp))
            }

            if (index < UploadStep.entries.size - 1) {
                Box(modifier = Modifier.weight(1f).height(2.dp).background(if (isCompleted) Orange500.copy(alpha = 0.5f) else White10).padding(horizontal = 8.dp))
            }
        }
    }
}

@Composable
fun DropZone(onFileSelected: () -> Unit) {
    GlassCard(
        modifier = Modifier
            .fillMaxWidth()
            .height(300.dp)
            .clickable { onFileSelected() }
    ) {
        Column(
            modifier = Modifier.fillMaxSize(),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Icon(Icons.Filled.CloudUpload, null, modifier = Modifier.size(64.dp), tint = Orange400)
            Spacer(modifier = Modifier.height(16.dp))
            Text("Upload Horizontal Video", color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.Bold)
            Text("Tap to browse files", color = White50, fontSize = 14.sp)
        }
    }
}

@Composable
fun DetailsForm(title: String, onTitleChange: (String) -> Unit, description: String, onDescriptionChange: (String) -> Unit, onBack: () -> Unit, onNext: () -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        Text("Video Details", color = Color.White, fontSize = 22.sp, fontWeight = FontWeight.Bold)
        
        OutlinedTextField(
            value = title,
            onValueChange = onTitleChange,
            label = { Text("Title *") },
            modifier = Modifier.fillMaxWidth(),
            colors = OutlinedTextFieldDefaults.colors(focusedTextColor = Color.White, unfocusedTextColor = Color.White)
        )

        OutlinedTextField(
            value = description,
            onValueChange = onDescriptionChange,
            label = { Text("Description") },
            modifier = Modifier.fillMaxWidth().height(120.dp),
            colors = OutlinedTextFieldDefaults.colors(focusedTextColor = Color.White, unfocusedTextColor = Color.White)
        )

        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            GlassButton("Back", onClick = onBack, variant = ButtonVariant.Secondary)
            GlassButton("Continue", onClick = onNext, variant = ButtonVariant.Primary)
        }
    }
}

@Composable
fun MetadataForm(selectedTags: Set<String>, onToggleTag: (String) -> Unit, onBack: () -> Unit, onNext: () -> Unit) {
    val tags = listOf("Cinematic", "Documentary", "Travel", "Urban", "Nature", "Aerial")
    
    Column(verticalArrangement = Arrangement.spacedBy(24.dp)) {
        Text("Mood & Genre Tags", color = Color.White, fontSize = 22.sp, fontWeight = FontWeight.Bold)

        FlowRow(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            tags.forEach { tag ->
                val isSelected = selectedTags.contains(tag)
                FilterChip(
                    selected = isSelected,
                    onClick = { onToggleTag(tag) },
                    label = { Text(tag) },
                    colors = FilterChipDefaults.filterChipColors(
                        selectedContainerColor = Orange500,
                        selectedLabelColor = Color.White,
                        containerColor = White10,
                        labelColor = White70
                    )
                )
            }
        }

        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            GlassButton("Back", onClick = onBack, variant = ButtonVariant.Secondary)
            GlassButton("Continue", onClick = onNext, variant = ButtonVariant.Primary)
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun FlowRow(modifier: Modifier, horizontalArrangement: Arrangement.Horizontal, verticalArrangement: Arrangement.Vertical, content: @Composable () -> Unit) {
    androidx.compose.foundation.layout.FlowRow(modifier, horizontalArrangement, verticalArrangement) {
        content()
    }
}

@Composable
fun PublishScreen(title: String, tags: List<String>, uploading: Boolean, progress: Float, onPublish: () -> Unit, onBack: () -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(24.dp)) {
        Text("Ready to Publish", color = Color.White, fontSize = 22.sp, fontWeight = FontWeight.Bold)

        GlassCard(modifier = Modifier.fillMaxWidth()) {
            Column(modifier = Modifier.padding(16.dp)) {
                Text(text = "Title", color = White50, fontSize = 12.sp)
                Text(text = title, color = Color.White, fontSize = 16.sp, fontWeight = FontWeight.Medium)
                Spacer(modifier = Modifier.height(12.dp))
                Text(text = "Tags", color = White50, fontSize = 12.sp)
                Text(text = tags.joinToString(", "), color = Color.White, fontSize = 14.sp)
            }
        }

        if (uploading) {
            LinearProgressIndicator(progress = { progress }, modifier = Modifier.fillMaxWidth().height(8.dp).clip(RoundedCornerShape(4.dp)), color = Orange500, trackColor = White10)
        }

        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            GlassButton("Back", onClick = onBack, variant = ButtonVariant.Secondary)
            GlassButton(if (uploading) "Publishing..." else "Publish Video", onClick = onPublish, variant = ButtonVariant.Primary, isLoading = uploading)
        }
    }
}
