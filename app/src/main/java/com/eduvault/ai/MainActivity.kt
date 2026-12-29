package com.eduvault.ai

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AccountCircle
import androidx.compose.material.icons.filled.AutoStories
import androidx.compose.material.icons.filled.Bluetooth
import androidx.compose.material.icons.filled.CalendarMonth
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.CloudOff
import androidx.compose.material.icons.filled.DarkMode
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.Fingerprint
import androidx.compose.material.icons.filled.FlashOn
import androidx.compose.material.icons.filled.Groups
import androidx.compose.material.icons.filled.LibraryBooks
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.Login
import androidx.compose.material.icons.filled.MenuBook
import androidx.compose.material.icons.filled.Password
import androidx.compose.material.icons.filled.PersonAdd
import androidx.compose.material.icons.filled.Psychology
import androidx.compose.material.icons.filled.Quiz
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.Storage
import androidx.compose.material.icons.filled.Sync
import androidx.compose.material.icons.filled.Visibility
import androidx.compose.material.icons.filled.VisibilityOff
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.ElevatedButton
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay

private val Blue = Color(0xFF2563EB)
private val Emerald = Color(0xFF10B981)
private val Orange = Color(0xFFF59E0B)
private val PageGray = Color(0xFFF5F7FB)

enum class Screen { Splash, Login, SignUp, Home, Tutor, Library, Tests, Settings }

data class Feature(
    val title: String,
    val subtitle: String,
    val icon: ImageVector,
    val target: Screen
)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { EduVaultApp() }
    }
}

@Composable
fun EduVaultApp() {
    var screen by remember { mutableStateOf(Screen.Splash) }
    var darkMode by remember { mutableStateOf(false) }

    MaterialTheme(
        colorScheme = if (darkMode) darkColorScheme(primary = Blue, secondary = Emerald, tertiary = Orange) else lightColorScheme(
            primary = Blue,
            secondary = Emerald,
            tertiary = Orange,
            background = PageGray,
            surface = Color.White
        )
    ) {
        Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
            when (screen) {
                Screen.Splash -> SplashScreen { screen = Screen.Login }
                Screen.Login -> LoginScreen(
                    onLogin = { screen = Screen.Home },
                    onOffline = { screen = Screen.Home },
                    onCreateAccount = { screen = Screen.SignUp }
                )
                Screen.SignUp -> SignUpScreen(onCreate = { screen = Screen.Home }, onBack = { screen = Screen.Login })
                Screen.Home, Screen.Tutor, Screen.Library, Screen.Tests, Screen.Settings -> MainShell(
                    screen = screen,
                    darkMode = darkMode,
                    onDarkModeChange = { darkMode = it },
                    onNavigate = { screen = it }
                )
            }
        }
    }
}

@Composable
fun SplashScreen(onDone: () -> Unit) {
    var visible by remember { mutableStateOf(false) }
    val scale by animateFloatAsState(
        targetValue = if (visible) 1f else 0.82f,
        animationSpec = tween(900),
        label = "logo-scale"
    )

    LaunchedEffect(Unit) {
        visible = true
        delay(2000)
        onDone()
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(Blue),
        contentAlignment = Alignment.Center
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            LogoMark(modifier = Modifier.scale(scale))
            Spacer(Modifier.height(20.dp))
            Text("EduVault AI", color = Color.White, style = MaterialTheme.typography.headlineMedium, fontWeight = FontWeight.Bold)
            Text("Education Without Limits.", color = Color.White.copy(alpha = 0.88f), style = MaterialTheme.typography.titleMedium)
        }
    }
}

@Composable
fun LoginScreen(onLogin: () -> Unit, onOffline: () -> Unit, onCreateAccount: () -> Unit) {
    var userId by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var rememberMe by remember { mutableStateOf(true) }
    var showPassword by remember { mutableStateOf(false) }
    var error by remember { mutableStateOf("") }

    AuthFrame {
        Text("Welcome Back", style = MaterialTheme.typography.headlineMedium, fontWeight = FontWeight.Bold)
        Spacer(Modifier.height(18.dp))
        VillageLearningIllustration()
        Spacer(Modifier.height(18.dp))
        OutlinedTextField(
            value = userId,
            onValueChange = { userId = it; error = "" },
            label = { Text("Email or Mobile Number") },
            leadingIcon = { Icon(Icons.Default.AccountCircle, null) },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true
        )
        Spacer(Modifier.height(10.dp))
        OutlinedTextField(
            value = password,
            onValueChange = { password = it; error = "" },
            label = { Text("Password") },
            leadingIcon = { Icon(Icons.Default.Lock, null) },
            trailingIcon = {
                IconButton(onClick = { showPassword = !showPassword }) {
                    Icon(if (showPassword) Icons.Default.VisibilityOff else Icons.Default.Visibility, null)
                }
            },
            visualTransformation = if (showPassword) VisualTransformation.None else PasswordVisualTransformation(),
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
            modifier = Modifier.fillMaxWidth(),
            singleLine = true
        )
        AnimatedVisibility(error.isNotBlank()) {
            Text(error, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall)
        }
        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
            Checkbox(checked = rememberMe, onCheckedChange = { rememberMe = it })
            Text("Remember Me", modifier = Modifier.weight(1f))
            TextButton(onClick = { }) { Text("Forgot Password") }
        }
        Button(
            onClick = {
                if (userId.isBlank() || password.length < 6) {
                    error = "Enter a valid email/mobile number and a password with at least 6 characters."
                } else {
                    onLogin()
                }
            },
            modifier = Modifier.fillMaxWidth(),
            colors = ButtonDefaults.buttonColors(containerColor = Blue)
        ) {
            Icon(Icons.Default.Login, null)
            Spacer(Modifier.width(8.dp))
            Text("Login")
        }
        OutlinedButton(onClick = onOffline, modifier = Modifier.fillMaxWidth()) {
            Icon(Icons.Default.CloudOff, null)
            Spacer(Modifier.width(8.dp))
            Text("Continue Offline")
        }
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
            OutlinedButton(onClick = { }, modifier = Modifier.weight(1f)) { Text("Google") }
            OutlinedButton(onClick = { }, modifier = Modifier.weight(1f)) { Text("Microsoft") }
        }
        ElevatedButton(onClick = { }, modifier = Modifier.fillMaxWidth()) {
            Icon(Icons.Default.Fingerprint, null)
            Spacer(Modifier.width(8.dp))
            Text("Use Face Unlock / Fingerprint")
        }
        TextButton(onClick = onCreateAccount, modifier = Modifier.align(Alignment.CenterHorizontally)) {
            Text("Create Account")
        }
    }
}

@Composable
fun SignUpScreen(onCreate: () -> Unit, onBack: () -> Unit) {
    var accepted by remember { mutableStateOf(false) }
    val languages = listOf("English", "Tamil", "Hindi", "Telugu", "Kannada", "Malayalam", "Bengali", "Marathi")
    val goals = listOf("School", "College", "Competitive Exams", "Skill Development")
    var language by remember { mutableStateOf("English") }
    var goal by remember { mutableStateOf("School") }

    AuthFrame {
        Text("Create Your EduVault Account", style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold)
        Text("Your encrypted local profile enables offline access after first sync.", color = MaterialTheme.colorScheme.onSurfaceVariant)
        Spacer(Modifier.height(12.dp))
        SectionTitle("Personal Details")
        FormField("Full Name")
        FormField("Date of Birth")
        FormField("Gender")
        SectionTitle("Academic Details")
        FormField("School/College")
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
            FormField("Class/Year", Modifier.weight(1f))
            FormField("Board", Modifier.weight(1f))
        }
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
            FormField("Department", Modifier.weight(1f))
            FormField("Roll Number (optional)", Modifier.weight(1f))
        }
        SectionTitle("Location")
        FormField("Country")
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
            FormField("State", Modifier.weight(1f))
            FormField("District", Modifier.weight(1f))
        }
        SectionTitle("Contact")
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
            FormField("Email", Modifier.weight(1f))
            FormField("Mobile Number", Modifier.weight(1f))
        }
        SectionTitle("Security")
        FormField("Password")
        FormField("Confirm Password")
        SectionTitle("Language Preference")
        ChoiceChips(languages, language) { language = it }
        SectionTitle("Learning Goal")
        ChoiceChips(goals, goal) { goal = it }
        Row(verticalAlignment = Alignment.CenterVertically) {
            Checkbox(checked = accepted, onCheckedChange = { accepted = it })
            Text("I agree to the Privacy Policy and Terms.")
        }
        Button(
            onClick = onCreate,
            enabled = accepted,
            modifier = Modifier.fillMaxWidth(),
            colors = ButtonDefaults.buttonColors(containerColor = Blue)
        ) {
            Icon(Icons.Default.PersonAdd, null)
            Spacer(Modifier.width(8.dp))
            Text("Create Account")
        }
        TextButton(onClick = onBack, modifier = Modifier.align(Alignment.CenterHorizontally)) { Text("Back to Login") }
    }
}

@Composable
fun MainShell(
    screen: Screen,
    darkMode: Boolean,
    onDarkModeChange: (Boolean) -> Unit,
    onNavigate: (Screen) -> Unit
) {
    Scaffold(
        bottomBar = {
            NavigationBar {
                NavigationBarItem(selected = screen == Screen.Home, onClick = { onNavigate(Screen.Home) }, icon = { Icon(Icons.Default.MenuBook, null) }, label = { Text("Home") })
                NavigationBarItem(selected = screen == Screen.Tutor, onClick = { onNavigate(Screen.Tutor) }, icon = { Icon(Icons.Default.Psychology, null) }, label = { Text("Tutor") })
                NavigationBarItem(selected = screen == Screen.Library, onClick = { onNavigate(Screen.Library) }, icon = { Icon(Icons.Default.LibraryBooks, null) }, label = { Text("Library") })
                NavigationBarItem(selected = screen == Screen.Tests, onClick = { onNavigate(Screen.Tests) }, icon = { Icon(Icons.Default.Quiz, null) }, label = { Text("Tests") })
                NavigationBarItem(selected = screen == Screen.Settings, onClick = { onNavigate(Screen.Settings) }, icon = { Icon(Icons.Default.Settings, null) }, label = { Text("Settings") })
            }
        }
    ) { padding ->
        when (screen) {
            Screen.Home -> HomeDashboard(padding, onNavigate)
            Screen.Tutor -> TutorScreen(padding)
            Screen.Library -> LibraryScreen(padding)
            Screen.Tests -> TestsScreen(padding)
            Screen.Settings -> SettingsScreen(padding, darkMode, onDarkModeChange)
            else -> Unit
        }
    }
}

@Composable
fun HomeDashboard(padding: PaddingValues, onNavigate: (Screen) -> Unit) {
    val features = listOf(
        Feature("Offline AI Tutor", "Ask, summarize, translate, quiz", Icons.Default.Psychology, Screen.Tutor),
        Feature("Offline Library", "NCERT, boards, exams, manuals", Icons.Default.LibraryBooks, Screen.Library),
        Feature("Smart Search", "Find answers with local sources", Icons.Default.Search, Screen.Tutor),
        Feature("AI Notes Generator", "Notes, maps, answers, sheets", Icons.Default.AutoStories, Screen.Tutor),
        Feature("Practice Tests", "Timed exams and weak topics", Icons.Default.Quiz, Screen.Tests),
        Feature("Flashcards", "Quick revision decks", Icons.Default.FlashOn, Screen.Tests),
        Feature("Study Planner", "Daily plans and reminders", Icons.Default.CalendarMonth, Screen.Settings),
        Feature("Teacher Packs", "Wi-Fi, Bluetooth, hotspot", Icons.Default.Download, Screen.Library),
        Feature("Peer Sharing", "QR, Wi-Fi Direct, Bluetooth", Icons.Default.Share, Screen.Settings),
        Feature("Community Box", "Local Wi-Fi school content", Icons.Default.Groups, Screen.Library)
    )

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(padding)
            .background(MaterialTheme.colorScheme.background),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Good Morning, Student!", style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold)
                    Text("Learn anywhere with your synced offline vault.", color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                OfflineBadge()
            }
        }
        item {
            OutlinedTextField(
                value = "",
                onValueChange = { },
                readOnly = true,
                leadingIcon = { Icon(Icons.Default.Search, null) },
                placeholder = { Text("Explain Newton's Third Law") },
                modifier = Modifier.fillMaxWidth()
            )
        }
        item {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                StatCard("Study Streak", "12 days", Icons.Default.CheckCircle, Modifier.weight(1f))
                StatCard("Progress", "68%", Icons.Default.AutoStories, Modifier.weight(1f))
            }
            Spacer(Modifier.height(10.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                StatCard("Storage Used", "1.8 GB", Icons.Default.Storage, Modifier.weight(1f))
                StatCard("Upcoming Exams", "3", Icons.Default.CalendarMonth, Modifier.weight(1f))
            }
        }
        item {
            Text("Recent Notes", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
            Spacer(Modifier.height(8.dp))
            RecentNote("Physics - Laws of Motion", "Saved offline - 16 mark revision sheet")
            RecentNote("Tamil Literature", "Translated summary ready")
        }
        item {
            Text("Main Features", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
        }
        item {
            LazyVerticalGrid(
                columns = GridCells.Adaptive(156.dp),
                modifier = Modifier.height(700.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                userScrollEnabled = false
            ) {
                items(features) { feature ->
                    FeatureCard(feature) { onNavigate(feature.target) }
                }
            }
        }
    }
}

@Composable
fun TutorScreen(padding: PaddingValues) {
    FeaturePage(
        padding = padding,
        title = "Offline AI Tutor",
        icon = Icons.Default.Psychology,
        summary = "On-device help for questions, chapter summaries, translations, quizzes, and simple or advanced explanations.",
        chips = listOf("Answer questions", "Summarize chapters", "Translate lessons", "Generate quizzes", "Indian languages"),
        bodyTitle = "Ask EduVault",
        body = "Why does a rocket move upward when gases push downward?"
    )
}

@Composable
fun LibraryScreen(padding: PaddingValues) {
    FeaturePage(
        padding = padding,
        title = "Offline Digital Library",
        icon = Icons.Default.LibraryBooks,
        summary = "Permanent offline access to books, videos, teacher packs, papers, and community knowledge box content.",
        chips = listOf("NCERT", "State Board", "Engineering", "Medical", "Diploma", "Lab Manuals", "Previous Papers"),
        bodyTitle = "Available Downloads",
        body = "Teacher Pack: Algebra Basics - 86 MB - synced from school hotspot"
    )
}

@Composable
fun TestsScreen(padding: PaddingValues) {
    FeaturePage(
        padding = padding,
        title = "Offline Practice Tests",
        icon = Icons.Default.Quiz,
        summary = "Timed exams, daily quizzes, chapter tests, offline scoring, weak topic detection, and revision suggestions.",
        chips = listOf("Timed Exam", "Daily Quiz", "Mock Test", "Chapter Test", "Weak Topics"),
        bodyTitle = "Performance",
        body = "Physics: 72% accuracy. Revise Newton's Third Law and friction numericals."
    )
}

@Composable
fun SettingsScreen(padding: PaddingValues, darkMode: Boolean, onDarkModeChange: (Boolean) -> Unit) {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(padding),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text("Settings", style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold)
            Text("Offline-first controls for language, sync, storage, sharing, privacy, and security.", color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        item {
            SettingRow("Dark Mode", Icons.Default.DarkMode) {
                Switch(checked = darkMode, onCheckedChange = onDarkModeChange)
            }
        }
        val rows = listOf(
            "Language" to Icons.Default.MenuBook,
            "Storage Manager" to Icons.Default.Storage,
            "Backup" to Icons.Default.Download,
            "Restore" to Icons.Default.Sync,
            "Offline Mode" to Icons.Default.CloudOff,
            "Sync Now" to Icons.Default.Sync,
            "Bluetooth Sharing" to Icons.Default.Bluetooth,
            "Knowledge Box Connection" to Icons.Default.Groups,
            "Privacy" to Icons.Default.Lock,
            "Security" to Icons.Default.Fingerprint,
            "Logout" to Icons.Default.Login
        )
        items(rows.size) { index ->
            SettingRow(rows[index].first, rows[index].second) {
                Icon(Icons.Default.CheckCircle, contentDescription = null, tint = Emerald)
            }
        }
    }
}

@Composable
fun FeaturePage(
    padding: PaddingValues,
    title: String,
    icon: ImageVector,
    summary: String,
    chips: List<String>,
    bodyTitle: String,
    body: String
) {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(padding),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Card(colors = CardDefaults.cardColors(containerColor = Blue)) {
                Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Icon(icon, contentDescription = null, tint = Color.White, modifier = Modifier.size(36.dp))
                    Text(title, color = Color.White, style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold)
                    Text(summary, color = Color.White.copy(alpha = 0.9f))
                    OfflineBadge(invert = true)
                }
            }
        }
        item { ChoiceChips(chips, chips.first()) { } }
        item {
            Card {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text(bodyTitle, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                    OutlinedTextField(value = body, onValueChange = { }, modifier = Modifier.fillMaxWidth())
                    HorizontalDivider()
                    Text("Source references: Downloaded Physics Textbook, Teacher Pack 04, Recent Notes", color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        }
    }
}

@Composable
fun AuthFrame(content: @Composable Column.() -> Unit) {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        contentPadding = PaddingValues(18.dp),
        verticalArrangement = Arrangement.Center
    ) {
        item {
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                shape = RoundedCornerShape(8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                    content = content
                )
            }
        }
    }
}

@Composable
fun LogoMark(modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .size(92.dp)
            .background(Color.White, RoundedCornerShape(8.dp))
            .padding(14.dp)
    ) {
        Box(Modifier.fillMaxSize().background(Emerald, RoundedCornerShape(8.dp)))
        Icon(Icons.Default.AutoStories, contentDescription = null, tint = Color.White, modifier = Modifier.align(Alignment.Center).size(44.dp))
        Box(Modifier.align(Alignment.BottomEnd).size(22.dp).background(Orange, CircleShape))
    }
}

@Composable
fun VillageLearningIllustration() {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .height(126.dp)
            .background(Blue.copy(alpha = 0.08f), RoundedCornerShape(8.dp))
            .padding(14.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Column {
            Text("Village Learning Hub", fontWeight = FontWeight.Bold)
            Text("Books, phones, AI tutor, and school Wi-Fi packs.", color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(8.dp))
            OfflineBadge()
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.Bottom) {
            IconBubble(Icons.Default.MenuBook, Emerald)
            IconBubble(Icons.Default.Psychology, Blue)
            IconBubble(Icons.Default.Groups, Orange)
        }
    }
}

@Composable
fun IconBubble(icon: ImageVector, color: Color) {
    Box(
        modifier = Modifier
            .size(42.dp)
            .background(color.copy(alpha = 0.14f), CircleShape),
        contentAlignment = Alignment.Center
    ) {
        Icon(icon, contentDescription = null, tint = color)
    }
}

@Composable
fun OfflineBadge(invert: Boolean = false) {
    Row(
        modifier = Modifier
            .background(if (invert) Color.White.copy(alpha = 0.16f) else Emerald.copy(alpha = 0.12f), CircleShape)
            .border(1.dp, if (invert) Color.White.copy(alpha = 0.5f) else Emerald.copy(alpha = 0.35f), CircleShape)
            .padding(horizontal = 10.dp, vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(Modifier.size(8.dp).background(Emerald, CircleShape))
        Spacer(Modifier.width(6.dp))
        Text("Offline Ready", color = if (invert) Color.White else Emerald, style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold)
    }
}

@Composable
fun SectionTitle(text: String) {
    Text(text, style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold, color = Blue)
}

@Composable
fun FormField(label: String, modifier: Modifier = Modifier) {
    var value by remember { mutableStateOf("") }
    OutlinedTextField(value = value, onValueChange = { value = it }, label = { Text(label) }, modifier = modifier.fillMaxWidth(), singleLine = true)
}

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun ChoiceChips(items: List<String>, selected: String, onSelected: (String) -> Unit) {
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        items.forEach { item ->
            FilterChip(selected = item == selected, onClick = { onSelected(item) }, label = { Text(item) })
        }
    }
}

@Composable
fun StatCard(title: String, value: String, icon: ImageVector, modifier: Modifier = Modifier) {
    Card(modifier = modifier, shape = RoundedCornerShape(8.dp)) {
        Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Icon(icon, null, tint = Blue)
            Text(value, style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold)
            Text(title, color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
            LinearProgressIndicator(progress = { 0.68f }, modifier = Modifier.fillMaxWidth(), color = Emerald)
        }
    }
}

@Composable
fun RecentNote(title: String, subtitle: String) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .background(MaterialTheme.colorScheme.surface, RoundedCornerShape(8.dp))
            .padding(12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Icon(Icons.Default.AutoStories, null, tint = Orange)
        Spacer(Modifier.width(10.dp))
        Column {
            Text(title, fontWeight = FontWeight.SemiBold)
            Text(subtitle, color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
        }
    }
}

@Composable
fun FeatureCard(feature: Feature, onClick: () -> Unit) {
    Card(onClick = onClick, shape = RoundedCornerShape(8.dp)) {
        Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Icon(feature.icon, null, tint = Blue, modifier = Modifier.size(30.dp))
            Text(feature.title, fontWeight = FontWeight.Bold)
            Text(feature.subtitle, color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
        }
    }
}

@Composable
fun SettingRow(title: String, icon: ImageVector, trailing: @Composable () -> Unit) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .background(MaterialTheme.colorScheme.surface, RoundedCornerShape(8.dp))
            .padding(14.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Icon(icon, null, tint = Blue)
        Spacer(Modifier.width(12.dp))
        Text(title, modifier = Modifier.weight(1f), fontWeight = FontWeight.SemiBold)
        trailing()
    }
}

@Preview(showBackground = true)
@Composable
fun EduVaultPreview() {
    EduVaultApp()
}
