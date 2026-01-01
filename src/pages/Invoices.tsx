import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Search,
    FileText,
    Download,
    Calendar,
    Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const invoicesData = [
    {
        id: "INV-2024-001",
        orderId: "ORD-2024-001234",
        date: "Dec 9, 2024",
        supplier: "MedSupply Panjim",
        amount: 24850,
        status: "Paid",
    },
    {
        id: "INV-2024-002",
        orderId: "ORD-2024-001230",
        date: "Dec 8, 2024",
        supplier: "Pharma Hub Margao",
        amount: 12450,
        status: "Paid",
    },
    {
        id: "INV-2024-003",
        orderId: "ORD-2024-001220",
        date: "Dec 1, 2024",
        supplier: "MedSupply Panjim",
        amount: 45600,
        status: "Paid",
    },
    {
        id: "INV-2024-004",
        orderId: "ORD-2024-001150",
        date: "Nov 15, 2024",
        supplier: "HealthCare Distributors",
        amount: 15300,
        status: "Pending",
    },
];

export default function Invoices() {
    const [searchQuery, setSearchQuery] = useState("");

    const handleDownload = (invoiceId: string) => {
        toast.success(`Downloading Invoice ${invoiceId}`);
    };

    const filteredInvoices = invoicesData.filter((inv) =>
        inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.supplier.toLowerCase().includes(searchQuery.toLowerCase())
    );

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
                                <h1 className="text-xl font-bold text-foreground">Invoices</h1>
                                <p className="text-sm text-muted-foreground">Manage and download your tax invoices</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-6">
                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                            placeholder="Search by Invoice #, Order # or Supplier..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 h-12 bg-card"
                        />
                    </div>
                    <Button variant="outline" className="h-12">
                        <Calendar className="w-4 h-4 mr-2" />
                        Date Range
                    </Button>
                </div>

                {/* Invoices Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card rounded-2xl border border-border overflow-hidden"
                >
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Invoice Details</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Supplier</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredInvoices.map((inv) => (
                                <TableRow key={inv.id}>
                                    <TableCell>
                                        <div>
                                            <p className="font-medium">{inv.id}</p>
                                            <p className="text-xs text-muted-foreground">{inv.orderId}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>{inv.date}</TableCell>
                                    <TableCell>{inv.supplier}</TableCell>
                                    <TableCell className="font-semibold">₹{inv.amount.toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Badge variant={inv.status === "Paid" ? "default" : "secondary"}>
                                            {inv.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button size="sm" variant="ghost" onClick={() => handleDownload(inv.id)}>
                                            <Download className="w-4 h-4 mr-2" />
                                            Download
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </motion.div>
            </div>
        </div>
    );
}
