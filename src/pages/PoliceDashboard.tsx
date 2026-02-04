import { useEffect, useState } from "react";
import {
  Shield,
  AlertTriangle,
  MapPin,
  Clock,
  Phone,
  Eye,
  Navigation,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL!,
  import.meta.env.VITE_SUPABASE_ANON_KEY!
);

const PoliceDashboard = () => {
  const [incidents, setIncidents] = useState<any[]>([]);

  useEffect(() => {
    loadIncidents();
  }, []);

  const loadIncidents = async () => {
    const { data } = await supabase
      .from("incidents")
      .select("*")
      .order("created_at", { ascending: false });

    setIncidents(data || []);
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* HEADER */}
      <header className="bg-gradient-to-r from-emerald-500 to-blue-500 p-4 text-white flex justify-between">
        <div className="flex items-center gap-2">
          <Shield />
          <h1 className="text-xl font-bold">Police Command Center</h1>
        </div>
        <Badge className="bg-white text-black">
          {incidents.length} Active Incidents
        </Badge>
      </header>

      <div className="container mx-auto px-6 py-8">

        <Card className="bg-white shadow">
          <CardHeader>
            <CardTitle className="flex gap-2 text-emerald-600">
              <AlertTriangle /> Live Emergency Alerts
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">

            {incidents.length === 0 && (
              <p>No incidents yet</p>
            )}

            {incidents.map((alert) => (
              <div
                key={alert.id}
                className="p-4 bg-slate-50 border-l-4 border-red-500 rounded"
              >

                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">{alert.type}</h3>
                    <p className="text-sm text-gray-500">
                      {alert.tourist_name}
                    </p>
                  </div>

                  <Badge>{alert.priority}</Badge>
                </div>

                <div className="flex gap-4 text-sm mt-2 text-gray-500">
                  <div className="flex gap-1">
                    <MapPin size={16} /> {alert.location}
                  </div>
                  <div className="flex gap-1">
                    <Clock size={16} /> {new Date(alert.created_at).toLocaleTimeString()}
                  </div>
                </div>

                <p className="mt-2">{alert.description}</p>

                <div className="flex gap-2 mt-3">
                  <Button size="sm" className="bg-red-600 text-white">
                    <Phone size={16} className="mr-1" /> Dispatch
                  </Button>
                  <Button size="sm" className="bg-blue-600 text-white">
                    <Eye size={16} className="mr-1" /> View
                  </Button>
                  <Button size="sm" className="bg-emerald-600 text-white">
                    <Navigation size={16} className="mr-1" /> Navigate
                  </Button>
                </div>

              </div>
            ))}

          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default PoliceDashboard;
