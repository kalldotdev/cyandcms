import { LogOut, Mail, User, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProfileCardProps {
  user: {
    name: string;
    email: string;
    createdAt: string;
    // role: string;
  };
}

export default function ProfileCard({ user }: ProfileCardProps) {
  const handleSignOut = async () => {
    try {
      // Create a form and submit it to trigger server-side sign out
      const form = document.createElement("form");
      form.method = "POST";
      form.action = "/api/auth/sign-out";
      document.body.appendChild(form);
      form.submit();
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Profile Information</CardTitle>
        <CardDescription>Your account details and settings</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Name</p>
              <p className="text-base font-semibold">{user.name}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <p className="text-base font-semibold">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium text-muted-foreground">
                Member Since
              </p>
              <p className="text-base font-semibold">
                {new Date(user.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 space-y-1">
              {/* <p className="text-sm font-medium text-muted-foreground">Role</p> */}
              {/* <p className="text-base font-semibold capitalize">{user.role}</p> */}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t">
          <Button
            onClick={handleSignOut}
            variant="destructive"
            className="w-full"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}