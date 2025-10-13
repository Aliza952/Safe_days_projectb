// src/pages/PoliceDashboard.tsx
import { useState } from "react";
import { Shield, AlertTriangle, MapPin, Users, Clock, Eye, Phone, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const PoliceDashboard = () => {
  const [activeIncidents] = useState(3);

  const emergencyAlerts = [
    {
      id: "SOS-001",
      type: "Emergency",
      location: "Mumbai Central Station",
      time: "2 min ago",
      status: "Active",
      priority: "High",
      tourist: "Aarav Patel",
      blockchainId: "BLK-MUM-TOUR-045",
    },
    {
      id: "INC-002",
      type: "Incident Report",
      location: "Connaught Place, Delhi",
      time: "15 min ago",
      status: "Investigating",
      priority: "Medium",
      tourist: "Riya Sharma",
      blockchainId: "BLK-DEL-TOUR-023",
    },
    {
      id: "ALT-003",
      type: "Safety Alert",
      location: "MG Road, Bengaluru",
      time: "1 hour ago",
      status: "Monitoring",
      priority: "Low",
      tourist: "Multiple",
      blockchainId: "N/A",
    },
  ];

  const incidentHeatmapData = [
    { area: "South Mumbai", incidents: 14, level: "Medium", trend: "+3%" },
    { area: "Indiranagar, Bengaluru", incidents: 5, level: "Low", trend: "-10%" },
    { area: "Connaught Place, Delhi", incidents: 9, level: "Medium", trend: "+7%" },
    { area: "T Nagar, Chennai", incidents: 2, level: "Low", trend: "-4%" },
    { area: "Bandra, Mumbai", incidents: 3, level: "Low", trend: "-8%" },
  ];

  const patrolUnits = [
    { id: "UNIT-01", officer: "Inspector Deshmukh", location: "Mumbai Central", status: "Active", lastUpdate: "5 min" },
    { id: "UNIT-02", officer: "ASI Verma", location: "Bengaluru East", status: "Active", lastUpdate: "12 min" },
    { id: "UNIT-03", officer: "Constable Reddy", location: "Delhi South Zone", status: "Break", lastUpdate: "25 min" },
    { id: "UNIT-04", officer: "Inspector Iyer", location: "Chennai North", status: "Active", lastUpdate: "8 min" },
  ];

  const handleEmergencyResponse = (id: string) => alert(`🚨 Dispatching emergency response for ${id}`);
  const handleViewDetails = (id: string) => alert(`📊 Viewing detailed report for ${id}`);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-gray-900 text-white">
      {/* HEADER */}
      <header className="bg-gradient-to-r from-emerald-500 via-cyan-400 to-blue-500 text-black shadow-lg sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Shield className="h-9 w-9 text-black/80" />
            <div>
              <h1 className="text-2xl font-bold">Police Command Center</h1>
              <p className="text-sm text-black/70">National Smart Safety Operations</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-black/10 text-black font-semibold">
              {activeIncidents} Active Incidents
            </Badge>
            <Button
              variant="outline"
              className="border-black/20 text-black bg-black/10 hover:bg-black/20 transition"
              asChild
            >
              <a href="/login">Logout</a>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            {/* EMERGENCY ALERTS */}
            <Card className="border-0 bg-white/10 backdrop-blur-md shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-emerald-400 text-xl">
                  <AlertTriangle className="h-6 w-6 text-emerald-400" />
                  Live Emergency Alerts
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Real-time alerts across metro zones
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                {emergencyAlerts.map((alert, index) => (
                  <div
                    key={index}
                    className={`relative p-5 rounded-xl border-l-4 hover:scale-[1.02] transition-all ${
                      alert.priority === "High"
                        ? "border-red-500 bg-red-500/10"
                        : alert.priority === "Medium"
                        ? "border-yellow-400 bg-yellow-400/10"
                        : "border-green-400 bg-green-400/10"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge
                            className={`${
                              alert.priority === "High"
                                ? "bg-red-500 text-white"
                                : alert.priority === "Medium"
                                ? "bg-yellow-400 text-black"
                                : "bg-green-500 text-white"
                            }`}
                          >
                            {alert.priority}
                          </Badge>
                          <Badge variant="outline" className="text-gray-300 border-gray-500/30">
                            {alert.id}
                          </Badge>
                        </div>
                        <h4 className="text-lg font-semibold mt-2">{alert.type}</h4>
                        <p className="text-sm text-gray-400">
                          {alert.tourist} • {alert.blockchainId}
                        </p>
                      </div>

                      <Badge
                        variant="outline"
                        className={`font-semibold ${
                          alert.status === "Active"
                            ? "text-red-400 border-red-400"
                            : alert.status === "Investigating"
                            ? "text-yellow-400 border-yellow-400"
                            : "text-green-400 border-green-400"
                        }`}
                      >
                        {alert.status}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-400 mt-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-emerald-400" /> {alert.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-cyan-400" /> {alert.time}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      {alert.status === "Active" && (
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-red-500 to-red-700 hover:opacity-90 text-white font-medium"
                          onClick={() => handleEmergencyResponse(alert.id)}
                        >
                          <Phone className="h-4 w-4 mr-2" /> Dispatch
                        </Button>
                      )}
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:opacity-90 text-white font-medium"
                        onClick={() => handleViewDetails(alert.id)}
                      >
                        <Eye className="h-4 w-4 mr-2" /> View
                      </Button>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white font-medium"
                      >
                        <Navigation className="h-4 w-4 mr-2" /> Navigate
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* INCIDENT HEATMAP */}
            <Card className="border-0 bg-white/10 backdrop-blur-md shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-cyan-300">
                  <MapPin className="h-6 w-6 text-cyan-400" />
                  Incident Heatmap Analysis
                </CardTitle>
                <CardDescription className="text-gray-300">
                  City-wise risk and weekly trends
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {incidentHeatmapData.map((area, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition"
                  >
                    <div>
                      <h4 className="font-semibold text-white">{area.area}</h4>
                      <div className="flex gap-3 mt-1">
                        <Badge
                          className={`${
                            area.level === "Medium"
                              ? "bg-yellow-400/20 text-yellow-300"
                              : "bg-green-400/20 text-green-300"
                          }`}
                        >
                          {area.level} Risk
                        </Badge>
                        <span className="text-sm text-gray-300">
                          {area.incidents} incidents
                        </span>
                        <span
                          className={`text-sm ${
                            area.trend.startsWith("+") ? "text-red-400" : "text-green-400"
                          }`}
                        >
                          {area.trend}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{area.incidents}</p>
                      <p className="text-xs text-gray-400">This Week</p>
                    </div>
                  </div>
                ))}

                <Separator className="my-4 bg-white/10" />

                <div className="grid grid-cols-3 text-center">
                  <div>
                    <p className="text-2xl font-bold text-red-400">33</p>
                    <p className="text-sm text-gray-400">Total Incidents</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-400">27</p>
                    <p className="text-sm text-gray-400">Resolved</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-emerald-400">89%</p>
                    <p className="text-sm text-gray-400">Resolution Rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* PATROL UNITS */}
            <Card className="border-0 bg-white/10 backdrop-blur-md shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-emerald-400">
                  <Users className="h-6 w-6 text-emerald-400" />
                  Active Patrol Units
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Live tracking of deployed officers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {patrolUnits.map((unit, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition"
                  >
                    <div className="flex justify-between mb-2">
                      <Badge variant="outline" className="text-gray-300 border-gray-400/30">
                        {unit.id}
                      </Badge>
                      <Badge
                        className={`${
                          unit.status === "Active"
                            ? "bg-green-400/20 text-green-300"
                            : "bg-yellow-400/20 text-yellow-300"
                        }`}
                      >
                        {unit.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium">{unit.officer}</p>
                    <p className="text-xs text-gray-400">{unit.location}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Last update: {unit.lastUpdate} ago
                    </p>
                  </div>
                ))}
                <Button className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:opacity-90">
                  <Users className="h-4 w-4 mr-2" />
                  Manage Units
                </Button>
              </CardContent>
            </Card>

            {/* PERFORMANCE */}
            <Card className="border-0 bg-white/10 backdrop-blur-md shadow-xl">
              <CardHeader>
                <CardTitle className="text-cyan-300">Response Performance</CardTitle>
                <CardDescription className="text-gray-300">
                  Today’s operational overview
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm">
                    <span>Average Response Time</span>
                    <span className="font-semibold">4.2 min</span>
                  </div>
                  <Progress value={85} className="h-2 bg-white/20" />
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span>Cases Resolved Today</span>
                    <span className="font-semibold">12 / 15</span>
                  </div>
                  <Progress value={80} className="h-2 bg-white/20" />
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span>Tourist Safety Score</span>
                    <span className="font-semibold text-emerald-400">94%</span>
                  </div>
                  <Progress value={94} className="h-2 bg-white/20" />
                </div>

                <Separator className="my-4 bg-white/10" />

                <div className="grid grid-cols-2 text-center gap-3">
                  <div className="p-3 rounded-lg bg-emerald-500/10">
                    <p className="text-xl font-bold text-emerald-300">1290</p>
                    <p className="text-xs text-gray-400">Active Tourists</p>
                  </div>
                  <div className="p-3 rounded-lg bg-cyan-500/10">
                    <p className="text-xl font-bold text-cyan-300">35</p>
                    <p className="text-xs text-gray-400">Officers On Duty</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoliceDashboard;
