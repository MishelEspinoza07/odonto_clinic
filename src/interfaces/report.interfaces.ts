export type ReportType = 
"dentists"
"patients"
"appointments"
"payments"
"inventory"; 

export interface ReportData {
    title: string,
    columns: string[];
    rows: Record<string, any>[];
    summary?: Record<string, any>;
}

export interface Report {
    id: number;
    title: string; 
    type: ReportType;
    generatedAt: string;
    generatedBy: string;
    totalRecords: number;
    data: ReportData;
}