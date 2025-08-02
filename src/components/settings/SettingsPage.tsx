import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe,
  CreditCard,
  Download,
  Trash2,
  ChevronLeft,
  Camera,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Lock,
  Eye,
  Smartphone,
  Monitor,
  Moon,
  Sun,
  Languages,
  Volume2
} from 'lucide-react';

interface SettingsPageProps {
  onBack: () => void;
}

export function SettingsPage({ onBack }: SettingsPageProps) {
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    bio: 'Passionate learner focused on web development and data science.',
    website: 'https://johndoe.dev',
    linkedin: 'https://linkedin.com/in/johndoe',
    github: 'https://github.com/johndoe'
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    courseUpdates: true,
    assignmentReminders: true,
    communityMessages: true,
    marketingEmails: false,
    weeklyDigest: true,
    achievementAlerts: true
  });

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showProgress: true,
    showAchievements: true,
    allowMessages: true,
    twoFactorAuth: false
  });

  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: 'light',
    language: 'en',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    autoplay: true,
    reducedMotion: false
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <h1 className="text-xl font-semibold text-[#003366]">Settings</h1>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="profile" className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="card-shadow">
              <CardContent className="p-0">
                <TabsList className="flex flex-col h-auto w-full bg-transparent">
                  <TabsTrigger value="profile" className="w-full justify-start p-4 data-[state=active]:bg-[#008080]/5 data-[state=active]:text-[#008080]">
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </TabsTrigger>
                  <TabsTrigger value="notifications" className="w-full justify-start p-4 data-[state=active]:bg-[#008080]/5 data-[state=active]:text-[#008080]">
                    <Bell className="w-4 h-4 mr-2" />
                    Notifications
                  </TabsTrigger>
                  <TabsTrigger value="security" className="w-full justify-start p-4 data-[state=active]:bg-[#008080]/5 data-[state=active]:text-[#008080]">
                    <Shield className="w-4 h-4 mr-2" />
                    Security & Privacy
                  </TabsTrigger>
                  <TabsTrigger value="appearance" className="w-full justify-start p-4 data-[state=active]:bg-[#008080]/5 data-[state=active]:text-[#008080]">
                    <Palette className="w-4 h-4 mr-2" />
                    Appearance
                  </TabsTrigger>
                  <TabsTrigger value="billing" className="w-full justify-start p-4 data-[state=active]:bg-[#008080]/5 data-[state=active]:text-[#008080]">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Billing
                  </TabsTrigger>
                  <TabsTrigger value="data" className="w-full justify-start p-4 data-[state=active]:bg-[#008080]/5 data-[state=active]:text-[#008080]">
                    <Download className="w-4 h-4 mr-2" />
                    Data & Privacy
                  </TabsTrigger>
                </TabsList>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Profile Settings */}
            <TabsContent value="profile">
              <div className="space-y-6">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366]">Profile Information</CardTitle>
                    <CardDescription>Update your personal information and public profile</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Profile Picture */}
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <img 
                          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" 
                          alt="Profile"
                          className="w-20 h-20 rounded-full object-cover"
                        />
                        <Button size="sm" className="absolute -bottom-2 -right-2 w-8 h-8 p-0 rounded-full">
                          <Camera className="w-4 h-4" />
                        </Button>
                      </div>
                      <div>
                        <h3 className="font-medium text-[#003366] mb-2">Profile Photo</h3>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Upload New</Button>
                          <Button variant="outline" size="sm">Remove</Button>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Basic Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={profileData.firstName}
                          onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={profileData.lastName}
                          onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="flex gap-2">
                        <Input
                          id="email"
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                          className="flex-1"
                        />
                        <Button variant="outline">
                          <Mail className="w-4 h-4 mr-2" />
                          Verify
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={profileData.phone}
                          onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={profileData.location}
                          onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={profileData.bio}
                        onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                        rows={3}
                        placeholder="Tell us about yourself..."
                      />
                    </div>

                    <Separator />

                    {/* Social Links */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Social Links</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="website">Website</Label>
                          <Input
                            id="website"
                            value={profileData.website}
                            onChange={(e) => setProfileData({...profileData, website: e.target.value})}
                            placeholder="https://yourwebsite.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="linkedin">LinkedIn</Label>
                          <Input
                            id="linkedin"
                            value={profileData.linkedin}
                            onChange={(e) => setProfileData({...profileData, linkedin: e.target.value})}
                            placeholder="https://linkedin.com/in/username"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="github">GitHub</Label>
                          <Input
                            id="github"
                            value={profileData.github}
                            onChange={(e) => setProfileData({...profileData, github: e.target.value})}
                            placeholder="https://github.com/username"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-3">
                      <Button variant="outline">Cancel</Button>
                      <Button className="bg-[#008080] hover:bg-[#006666]">Save Changes</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Notification Settings */}
            <TabsContent value="notifications">
              <div className="space-y-6">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366]">Notification Preferences</CardTitle>
                    <CardDescription>Choose how you want to be notified about course updates and activities</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Delivery Methods */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Delivery Methods</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-gray-600" />
                            <div>
                              <p className="font-medium">Email Notifications</p>
                              <p className="text-sm text-gray-600">Receive notifications via email</p>
                            </div>
                          </div>
                          <Switch
                            checked={notificationSettings.emailNotifications}
                            onCheckedChange={(checked) => 
                              setNotificationSettings({...notificationSettings, emailNotifications: checked})
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Smartphone className="w-5 h-5 text-gray-600" />
                            <div>
                              <p className="font-medium">Push Notifications</p>
                              <p className="text-sm text-gray-600">Receive notifications on your device</p>
                            </div>
                          </div>
                          <Switch
                            checked={notificationSettings.pushNotifications}
                            onCheckedChange={(checked) => 
                              setNotificationSettings({...notificationSettings, pushNotifications: checked})
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-gray-600" />
                            <div>
                              <p className="font-medium">SMS Notifications</p>
                              <p className="text-sm text-gray-600">Receive important updates via SMS</p>
                            </div>
                          </div>
                          <Switch
                            checked={notificationSettings.smsNotifications}
                            onCheckedChange={(checked) => 
                              setNotificationSettings({...notificationSettings, smsNotifications: checked})
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Learning Notifications */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Learning Notifications</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Course Updates</p>
                            <p className="text-sm text-gray-600">New lessons, announcements, and course changes</p>
                          </div>
                          <Switch
                            checked={notificationSettings.courseUpdates}
                            onCheckedChange={(checked) => 
                              setNotificationSettings({...notificationSettings, courseUpdates: checked})
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Assignment Reminders</p>
                            <p className="text-sm text-gray-600">Reminders for upcoming assignments and deadlines</p>
                          </div>
                          <Switch
                            checked={notificationSettings.assignmentReminders}
                            onCheckedChange={(checked) => 
                              setNotificationSettings({...notificationSettings, assignmentReminders: checked})
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Achievement Alerts</p>
                            <p className="text-sm text-gray-600">Notifications when you earn badges or complete milestones</p>
                          </div>
                          <Switch
                            checked={notificationSettings.achievementAlerts}
                            onCheckedChange={(checked) => 
                              setNotificationSettings({...notificationSettings, achievementAlerts: checked})
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Community & Marketing */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Community & Marketing</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Community Messages</p>
                            <p className="text-sm text-gray-600">Messages from instructors and fellow students</p>
                          </div>
                          <Switch
                            checked={notificationSettings.communityMessages}
                            onCheckedChange={(checked) => 
                              setNotificationSettings({...notificationSettings, communityMessages: checked})
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Weekly Digest</p>
                            <p className="text-sm text-gray-600">Weekly summary of your learning progress</p>
                          </div>
                          <Switch
                            checked={notificationSettings.weeklyDigest}
                            onCheckedChange={(checked) => 
                              setNotificationSettings({...notificationSettings, weeklyDigest: checked})
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Marketing Emails</p>
                            <p className="text-sm text-gray-600">Promotional content and course recommendations</p>
                          </div>
                          <Switch
                            checked={notificationSettings.marketingEmails}
                            onCheckedChange={(checked) => 
                              setNotificationSettings({...notificationSettings, marketingEmails: checked})
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-3">
                      <Button variant="outline">Reset to Default</Button>
                      <Button className="bg-[#008080] hover:bg-[#006666]">Save Preferences</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Security & Privacy */}
            <TabsContent value="security">
              <div className="space-y-6">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366]">Password & Security</CardTitle>
                    <CardDescription>Manage your account security and privacy settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Change Password */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Change Password</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="currentPassword">Current Password</Label>
                          <Input id="currentPassword" type="password" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="newPassword">New Password</Label>
                          <Input id="newPassword" type="password" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirmPassword">Confirm New Password</Label>
                          <Input id="confirmPassword" type="password" />
                        </div>
                        <Button className="bg-[#008080] hover:bg-[#006666]">
                          Update Password
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    {/* Two-Factor Authentication */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Two-Factor Authentication</h3>
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Shield className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium">Two-Factor Authentication</p>
                            <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                          </div>
                        </div>
                        <Switch
                          checked={privacySettings.twoFactorAuth}
                          onCheckedChange={(checked) => 
                            setPrivacySettings({...privacySettings, twoFactorAuth: checked})
                          }
                        />
                      </div>
                    </div>

                    <Separator />

                    {/* Privacy Settings */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Privacy Settings</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="profileVisibility">Profile Visibility</Label>
                          <Select value={privacySettings.profileVisibility} onValueChange={(value) => 
                            setPrivacySettings({...privacySettings, profileVisibility: value})
                          }>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="public">Public</SelectItem>
                              <SelectItem value="private">Private</SelectItem>
                              <SelectItem value="contacts">Contacts Only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Show Learning Progress</p>
                            <p className="text-sm text-gray-600">Allow others to see your course progress</p>
                          </div>
                          <Switch
                            checked={privacySettings.showProgress}
                            onCheckedChange={(checked) => 
                              setPrivacySettings({...privacySettings, showProgress: checked})
                            }
                          />
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Show Achievements</p>
                            <p className="text-sm text-gray-600">Display your badges and certificates publicly</p>
                          </div>
                          <Switch
                            checked={privacySettings.showAchievements}
                            onCheckedChange={(checked) => 
                              setPrivacySettings({...privacySettings, showAchievements: checked})
                            }
                          />
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Allow Messages</p>
                            <p className="text-sm text-gray-600">Let other students and instructors send you messages</p>
                          </div>
                          <Switch
                            checked={privacySettings.allowMessages}
                            onCheckedChange={(checked) => 
                              setPrivacySettings({...privacySettings, allowMessages: checked})
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button className="bg-[#008080] hover:bg-[#006666]">Save Security Settings</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Appearance */}
            <TabsContent value="appearance">
              <div className="space-y-6">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366]">Appearance & Preferences</CardTitle>
                    <CardDescription>Customize your learning experience</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Theme */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Theme</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <Button
                          variant={appearanceSettings.theme === 'light' ? 'default' : 'outline'}
                          className="flex flex-col items-center gap-2 h-auto p-4"
                          onClick={() => setAppearanceSettings({...appearanceSettings, theme: 'light'})}
                        >
                          <Sun className="w-6 h-6" />
                          Light
                        </Button>
                        <Button
                          variant={appearanceSettings.theme === 'dark' ? 'default' : 'outline'}
                          className="flex flex-col items-center gap-2 h-auto p-4"
                          onClick={() => setAppearanceSettings({...appearanceSettings, theme: 'dark'})}
                        >
                          <Moon className="w-6 h-6" />
                          Dark
                        </Button>
                        <Button
                          variant={appearanceSettings.theme === 'system' ? 'default' : 'outline'}
                          className="flex flex-col items-center gap-2 h-auto p-4"
                          onClick={() => setAppearanceSettings({...appearanceSettings, theme: 'system'})}
                        >
                          <Monitor className="w-6 h-6" />
                          System
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    {/* Localization */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Localization</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="language">Language</Label>
                          <Select value={appearanceSettings.language} onValueChange={(value) => 
                            setAppearanceSettings({...appearanceSettings, language: value})
                          }>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="en">English</SelectItem>
                              <SelectItem value="es">Spanish</SelectItem>
                              <SelectItem value="fr">French</SelectItem>
                              <SelectItem value="de">German</SelectItem>
                              <SelectItem value="zh">Chinese</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select value={appearanceSettings.timezone} onValueChange={(value) => 
                            setAppearanceSettings({...appearanceSettings, timezone: value})
                          }>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="America/New_York">Eastern Time</SelectItem>
                              <SelectItem value="America/Chicago">Central Time</SelectItem>
                              <SelectItem value="America/Denver">Mountain Time</SelectItem>
                              <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                              <SelectItem value="Europe/London">GMT</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Learning Preferences */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Learning Preferences</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Auto-play Videos</p>
                            <p className="text-sm text-gray-600">Automatically play the next video in sequence</p>
                          </div>
                          <Switch
                            checked={appearanceSettings.autoplay}
                            onCheckedChange={(checked) => 
                              setAppearanceSettings({...appearanceSettings, autoplay: checked})
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Reduced Motion</p>
                            <p className="text-sm text-gray-600">Minimize animations and transitions</p>
                          </div>
                          <Switch
                            checked={appearanceSettings.reducedMotion}
                            onCheckedChange={(checked) => 
                              setAppearanceSettings({...appearanceSettings, reducedMotion: checked})
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button className="bg-[#008080] hover:bg-[#006666]">Save Preferences</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Billing */}
            <TabsContent value="billing">
              <div className="space-y-6">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366]">Billing & Subscription</CardTitle>
                    <CardDescription>Manage your subscription and payment methods</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Current Plan */}
                    <div className="p-6 border border-[#008080] bg-[#008080]/5 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-[#003366]">Pro Plan</h3>
                          <p className="text-sm text-gray-600">Access to all courses and premium features</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-[#003366]">$29.99</p>
                          <p className="text-sm text-gray-600">/month</p>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-sm text-gray-600">Next billing: March 15, 2024</p>
                        <Button variant="outline">Change Plan</Button>
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Payment Method</h3>
                      <div className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <CreditCard className="w-5 h-5 text-gray-600" />
                            <div>
                              <p className="font-medium">•••• •••• •••• 4242</p>
                              <p className="text-sm text-gray-600">Expires 12/26</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">Update</Button>
                        </div>
                      </div>
                    </div>

                    {/* Billing History */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Billing History</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <p className="font-medium">Pro Plan - February 2024</p>
                            <p className="text-sm text-gray-600">Paid on Feb 15, 2024</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">$29.99</p>
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4 mr-1" />
                              Invoice
                            </Button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <p className="font-medium">Pro Plan - January 2024</p>
                            <p className="text-sm text-gray-600">Paid on Jan 15, 2024</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">$29.99</p>
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4 mr-1" />
                              Invoice
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Cancel Subscription
                      </Button>
                      <Button className="bg-[#008080] hover:bg-[#006666]">Update Billing</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Data & Privacy */}
            <TabsContent value="data">
              <div className="space-y-6">
                <Card className="card-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#003366]">Data Management</CardTitle>
                    <CardDescription>Control your data and account management options</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Data Export */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-[#003366]">Data Export</h3>
                      <p className="text-sm text-gray-600">
                        Download a copy of your data including course progress, certificates, and account information.
                      </p>
                      <Button className="bg-[#008080] hover:bg-[#006666]">
                        <Download className="w-4 h-4 mr-2" />
                        Request Data Export
                      </Button>
                    </div>

                    <Separator />

                    {/* Account Deletion */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-red-600">Danger Zone</h3>
                      <div className="p-4 border border-red-200 bg-red-50 rounded-lg">
                        <h4 className="font-medium text-red-800 mb-2">Delete Account</h4>
                        <p className="text-sm text-red-700 mb-4">
                          Permanently delete your account and all associated data. This action cannot be undone.
                        </p>
                        <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}