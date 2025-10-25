import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Terms() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-subtle p-4">
      <div className="max-w-4xl mx-auto space-y-6 py-8">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <ThemeToggle />
        </div>

        <Card className="border-0 shadow-glow">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-gradient-primary">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-3xl">Terms & Conditions</CardTitle>
            </div>
          </CardHeader>
          
          <CardContent className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-muted-foreground mb-6">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using HealthTrack, you accept and agree to be bound by the terms
                and provision of this agreement. If you do not agree to these Terms & Conditions,
                please do not use this service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">2. Use of Service</h2>
              <p>
                HealthTrack is a personal health tracking application designed to help you monitor
                your daily health metrics including steps, water intake, mental health, sleep,
                exercise, and other wellness data.
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>You must be at least 13 years old to use this service</li>
                <li>You are responsible for maintaining the confidentiality of your account</li>
                <li>You agree to provide accurate and complete information</li>
                <li>You will not use the service for any illegal or unauthorized purpose</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">3. Health Information</h2>
              <p>
                The information provided by HealthTrack is for informational purposes only and
                should not be considered medical advice. Always consult with a qualified healthcare
                provider regarding any health concerns.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">4. Privacy & Data</h2>
              <p>
                We take your privacy seriously. Your health data is encrypted and stored securely.
                We will never sell your personal health information to third parties.
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Your data is stored securely in our encrypted database</li>
                <li>You can export or delete your data at any time</li>
                <li>We use industry-standard security measures to protect your information</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">5. Third-Party Services</h2>
              <p>
                HealthTrack may integrate with third-party services such as Google for
                authentication. Your use of these services is subject to their respective terms and
                conditions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">6. Limitation of Liability</h2>
              <p>
                HealthTrack and its creators shall not be liable for any indirect, incidental,
                special, consequential, or punitive damages resulting from your use of the service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">7. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. We will notify users of any
                material changes. Your continued use of the service after such modifications
                constitutes acceptance of the updated terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">8. Contact</h2>
              <p>
                If you have any questions about these Terms & Conditions, please contact us through
                the app's support section.
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
