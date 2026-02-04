import { useEffect, useState } from "react";
import {
  Shield,
  AlertTriangle,
  MapPin,
  Eye,
  EyeOff,
  Bell,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import GeofencingMonitor from "@/GeofencingMonitor";
import { createClient } from "@supabase/supabase-js";

// SUPABASE
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL!,
  import.meta.env.VITE_SUPABASE_ANON_KEY!
);

const TouristDashboard = () => {
  const navigate = useNavigate();

  const [storedBlockchainId, setStoredBlockchainId] = useState<string | null>(null);
  const [last4, setLast4] = useState("");
  const [showId, setShowId] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  const [incidentType, setIncidentType] = useState("");
  const [incidentDesc, setIncidentDesc] = useState("");

  // LOAD USER
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      const u = JSON.parse(saved);
      setStoredBlockchainId(u.blockchainId);
    }
  }, []);

  // REVEAL ID
  const handleRevealId = () => {
    if (!storedBlockchainId) return;
    if (storedBlockchainId.slice(-4) === last4) setShowId(true);
    else alert("Last 4 digits incorrect");
  };

  // SEND SOS (INSERT TO SUPABASE)
  const handleSOS = async () => {
    setSosActive(true);

    await supabase.from("incidents").insert([
      {
        type: "Emergency",
        description: "SOS triggered by tourist",
        location: "Current Location",
        priority: "High",
        tourist_name: "Demo Tourist",
      },
    ]);

    alert("🚨 SOS Sent to Police");
    setTimeout(() => setSosActive(false), 3000);
  };

  // REPORT INCIDENT
  const submitIncident = async () => {
    if (!incidentType || !incidentDesc) {
      alert("Fill all fields");
      return;
    }

    await supabase.from("incidents").insert([
      {
        type: incidentType,
        description: incidentDesc,
        location: "Current Location",
        priority: "Medium",
        tourist_name: "Demo Tourist",
      },
    ]);

    setIncidentType("");
    setIncidentDesc("");
    alert("Incident sent to police");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-6 py-4 flex justify-between">
          <div className="flex items-center gap-2">
            <Shield className="text-green-600" />
            <h1 className="text-xl font-bold">Tourist Safety Dashboard</h1>
          </div>
          <Button variant="outline" onClick={() => navigate(-1)}>
            ← Back
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 grid md:grid-cols-3 gap-6">

        {/* LEFT */}
        <div className="space-y-6">

          <Card>
            <CardHeader>
              <CardTitle className="text-red-600 flex gap-2">
                <AlertTriangle /> Emergency SOS
              </CardTitle>
              <CardDescription>Immediate police assistance</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                className="w-full bg-red-600"
                onClick={handleSOS}
                disabled={sosActive}
              >
                {sosActive ? "SOS ACTIVE..." : "SEND SOS"}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Blockchain Safety ID</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {!showId ? (
                <>
                  <Label>Enter Last 4 Digits</Label>
                  <Input value={last4} onChange={(e) => setLast4(e.target.value)} />
                  <Button onClick={handleRevealId}>
                    <Eye className="mr-2 h-4 w-4" /> Reveal ID
                  </Button>
                </>
              ) : (
                <>
                  <p className="font-mono text-green-600">{storedBlockchainId}</p>
                  <Button variant="outline" onClick={() => setShowId(false)}>
                    <EyeOff className="mr-2 h-4 w-4" /> Hide
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className="bg-green-600">Verified Tourist</Badge>
            </CardContent>
          </Card>

        </div>

        {/* MIDDLE */}
        <div className="space-y-6">
          <GeofencingMonitor />

          <Card>
            <CardHeader>
              <CardTitle className="flex gap-2">
                <MapPin /> Nearby Safety Services
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full">Police Station</Button>
              <Button variant="outline" className="w-full">Hospital</Button>
              <Button variant="outline" className="w-full">Tourist Help Desk</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex gap-2">
                <Bell /> Safety Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>No active alerts</CardContent>
          </Card>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          <Card>
            <CardHeader>
              <CardTitle className="flex gap-2">
                <FileText /> Report Incident
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <select
                className="w-full border p-2 rounded"
                value={incidentType}
                onChange={(e) => setIncidentType(e.target.value)}
              >
                <option value="">Select Type</option>
                <option>Theft</option>
                <option>Harassment</option>
                <option>Accident</option>
                <option>Suspicious Activity</option>
              </select>

              <textarea
                className="w-full border p-2 rounded"
                rows={3}
                value={incidentDesc}
                onChange={(e) => setIncidentDesc(e.target.value)}
                placeholder="Describe what happened..."
              />

              <Button className="w-full bg-green-600" onClick={submitIncident}>
                Submit Report
              </Button>
            </CardContent>
          </Card>

        </div>

      </div>
    </div>
  );
};

export default TouristDashboard;
