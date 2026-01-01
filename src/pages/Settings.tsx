import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    User,
    Bell,
    Lock,
    LogOut,
    Shield,
    HelpCircle,
    FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/context/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";

export default function Settings() {
    const { user, logout } = useAuth();
    const [notifications, setNotifications] = useState(true);

    const handleSave = () => {
        toast.success("Settings saved successfully");
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border sticky top-0 z-20">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="icon" asChild>
                                <Link to="/dashboard">
                                    <ArrowLeft className="w-5 h-5" />
                                </Link>
                            </Button>
                            <div>
                                <h1 className="text-xl font-bold text-foreground">Settings</h1>
                                <p className="text-sm text-muted-foreground">Manage your account preferences</p>
                            </div>
                        </div>
                        <Button onClick={handleSave}>Save Changes</Button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-6 max-w-4xl">
                <div className="grid gap-6">

                    {/* Profile Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card rounded-2xl border border-border p-6"
                    >
                        <div className="flex items-center gap-2 mb-6">
                            <User className="w-5 h-5 text-primary" />
                            <h2 className="text-lg font-semibold">Profile Information</h2>
                        </div>

                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="flex flex-col items-center gap-3">
                                <Avatar className="w-24 h-24">
                                    <AvatarImage src="" />
                                    <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
                                        {user?.name.charAt(0) || "U"}
                                    </AvatarFallback>
                                </Avatar>
                                <Button variant="outline" size="sm">Change Photo</Button>
                            </div>

                            <div className="flex-1 grid gap-4 w-full">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <Input id="name" defaultValue={user?.name} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input id="email" defaultValue={user?.email} disabled />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone</Label>
                                        <Input id="phone" defaultValue="+91 9876543210" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="role">Role</Label>
                                        <Input id="role" defaultValue={user?.role} disabled />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Notifications */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-card rounded-2xl border border-border p-6"
                    >
                        <div className="flex items-center gap-2 mb-6">
                            <Bell className="w-5 h-5 text-primary" />
                            <h2 className="text-lg font-semibold">Notifications</h2>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Order Updates</p>
                                    <p className="text-sm text-muted-foreground">Receive alerts when your order status changes</p>
                                </div>
                                <Switch checked={notifications} onCheckedChange={setNotifications} />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Low Stock Alerts</p>
                                    <p className="text-sm text-muted-foreground">Get notified when inventory runs low</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Promotions</p>
                                    <p className="text-sm text-muted-foreground">Receive offers from distributors</p>
                                </div>
                                <Switch />
                            </div>
                        </div>
                    </motion.div>

                    {/* Security */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-card rounded-2xl border border-border p-6"
                    >
                        <div className="flex items-center gap-2 mb-6">
                            <Shield className="w-5 h-5 text-primary" />
                            <h2 className="text-lg font-semibold">Security</h2>
                        </div>
                        <div className="space-y-4">
                            <Button variant="outline" className="w-full justify-start gap-2">
                                <Lock className="w-4 h-4" />
                                Change Password
                            </Button>
                            <Button variant="outline" className="w-full justify-start gap-2">
                                <FileText className="w-4 h-4" />
                                Two-Factor Authentication
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-card rounded-2xl border border-border p-6"
                    >
                        <Button variant="destructive" className="w-full" onClick={logout}>
                            <LogOut className="w-4 h-4 mr-2" />
                            Sign Out
                        </Button>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
