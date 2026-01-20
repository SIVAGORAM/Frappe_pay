import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';

import SetupPage from './features/setup/SetupPage';
import SetupList from './features/setup/SetupList';

import CompanyPage from './features/company/CompanyPage';
import CompanyList from './features/company/components/CompanyList';

import DepartmentPage from './features/department/DepartmentPage';
import DepartmentList from './features/department/components/DepartmentList';

import DesignationPage from './features/designation/DesignationPage';
import DesignationList from './features/designation/components/DesignationList';

import EmployeeTypePage from './features/employee_type/EmployeeTypePage';
import EmployeeTypeList from './features/employee_type/components/EmployeeTypeList';

import LeaveTypePage from './features/leave_type/LeaveTypePage';
import LeaveTypeList from './features/leave_type/components/LeaveTypeList';

import HolidaysPage from './features/holidays/HolidaysPage';
import HolidaysList from './features/holidays/components/HolidaysList';

import DeductionsPage from './features/deductions/DeductionsPage';
import DeductionsList from './features/deductions/components/DeductionsList';

import EarningsPage from './features/earnings/EarningsPage';
import EarningsList from './features/earnings/components/EarningsList';

import BenefitsPage from './features/benefits/BenefitsPage';
import BenefitsList from './features/benefits/components/BenefitsList';

import PayBandsPage from './features/pay_bands/PayBandsPage';
import PayBandsList from './features/pay_bands/components/PayBandsList';

import LoanTypesPage from './features/loan_types/LoanTypesPage';
import LoanTypesList from './features/loan_types/components/LoanTypesList';

import WeekoffsPage from './features/weekoffs/WeekoffsPage';
import WeekoffsList from './features/weekoffs/components/WeekoffsList';

import AssetListPage from './features/asset_list/AssetListPage';
import AssetListList from './features/asset_list/AssetListList';

import SickTypePage from './features/sick_type/SickTypePage';
import SickTypeList from './features/sick_type/SickTypeList';

import ThirdPartyLoansPage from './features/third_party_loans/ThirdPartyLoansPage';
import ThirdPartyLoansList from './features/third_party_loans/ThirdPartyLoansList';

import DocumentsPage from './features/add_documents/DocumentsPage';
import DocumentsList from './features/add_documents/DocumentsList';

import PayPeriodsPage from './features/pay_periods/PayPeriodsPage';
import PayPeriodsList from './features/pay_periods/PayPeriodsList';

import StatutoryInterestPage from './features/statutory_interest/StatutoryInterestPage';
import StatutoryInterestList from './features/statutory_interest/StatutoryInterestList';

import NotesPage from './features/notes/NotesPage';
import NotesList from './features/notes/NotesList';
import ActivityPage from './features/activity/ActivityPage';
import ActivityList from './features/activity/ActivityList';
import EmployerCostsPage from './features/employer_costs/EmployerCostsPage';
import EmployerCostsList from './features/employer_costs/EmployerCostsList';
import PayrollUnitsPage from './features/payroll_units/PayrollUnitsPage';
import PayrollUnitsList from './features/payroll_units/PayrollUnitsList';
import ObjectivesPage from './features/objectives/ObjectivesPage';
import ObjectivesList from './features/objectives/ObjectivesList';
import ReimbursementsPage from './features/reimbursements/ReimbursementsPage';
import ReimbursementsList from './features/reimbursements/ReimbursementsList';
import PayeSlabsPage from './features/paye_slabs/PayeSlabsPage';
import PayeSlabsList from './features/paye_slabs/PayeSlabsList';
import SickSheetPage from './features/sick_sheet/SickSheetPage';

// Simple Placeholders
const Dashboard = () => <div className="p-10"><h1>Dashboard</h1><p>Select a module from the menu.</p></div>;

const App = () => {
  return (
    <Router basename="/payroll-app">
      <Routes>
        <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
        
        {/* Batch 1 Routes */}
        <Route path="/setup" element={<SetupPage />} />
        <Route path="/setup-list" element={<SetupList />} />
        <Route path="/company" element={<CompanyPage />} />
        <Route path="/company-list" element={<CompanyList />} />
        <Route path="/department" element={<DepartmentPage />} />
        <Route path="/department-list" element={<DepartmentList />} />
        <Route path="/designation" element={<DesignationPage />} />
        <Route path="/designation-list" element={<DesignationList />} />
        <Route path="/employee-type" element={<EmployeeTypePage />} />
        <Route path="/employee-type-list" element={<EmployeeTypeList />} />
        
        {/* Batch 2 Routes */}
        <Route path="/pay-bands" element={<PayBandsPage />} />
        <Route path="/pay-bands-list" element={<PayBandsList />} />
        <Route path="/earnings" element={<EarningsPage />} />
        <Route path="/earnings-list" element={<EarningsList />} />
        <Route path="/deductions" element={<DeductionsPage />} />
        <Route path="/deductions-list" element={<DeductionsList />} />
        <Route path="/leave-type" element={<LeaveTypePage />} />
        <Route path="/leave-type-list" element={<LeaveTypeList />} />
        <Route path="/min-wage" element={<Navigate to="/dashboard" />} /> 
        <Route path="/holidays" element={<HolidaysPage />} />
        <Route path="/holidays-list" element={<HolidaysList />} />
        <Route path="/benefits" element={<BenefitsPage />} />
        <Route path="/benefits-list" element={<BenefitsList />} />
        <Route path="/loan-types" element={<LoanTypesPage />} />
        <Route path="/loan-types-list" element={<LoanTypesList />} />
        <Route path="/weekoffs" element={<WeekoffsPage />} />
        <Route path="/weekoffs-list" element={<WeekoffsList />} />

        {/* Batch 3 Routes */}
        <Route path="/asset-list" element={<AssetListPage />} />
        <Route path="/asset-list-list" element={<AssetListList />} />
        <Route path="/sick-type" element={<SickTypePage />} />
        <Route path="/sick-type-list" element={<SickTypeList />} />
        <Route path="/third-party-loans" element={<ThirdPartyLoansPage />} />
        <Route path="/third-party-loans-list" element={<ThirdPartyLoansList />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/documents-list" element={<DocumentsList />} />
        <Route path="/pay-periods" element={<PayPeriodsPage />} />
        <Route path="/pay-periods-list" element={<PayPeriodsList />} />
        <Route path="/statutory-interest" element={<StatutoryInterestPage />} />
        <Route path="/statutory-interest-list" element={<StatutoryInterestList />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/notes-list" element={<NotesList />} />

        {/* Batch 4 Routes */}
        <Route path="/activity" element={<ActivityPage />} />
        <Route path="/activity-list" element={<ActivityList />} />
        <Route path="/employer-costs" element={<EmployerCostsPage />} />
        <Route path="/employer-costs-list" element={<EmployerCostsList />} />
        <Route path="/payroll-units" element={<PayrollUnitsPage />} />
        <Route path="/payroll-units-list" element={<PayrollUnitsList />} />
        <Route path="/objectives" element={<ObjectivesPage />} />
        <Route path="/objectives-list" element={<ObjectivesList />} />
        <Route path="/reimbursements" element={<ReimbursementsPage />} />
        <Route path="/reimbursements-list" element={<ReimbursementsList />} />
        <Route path="/paye-slabs" element={<PayeSlabsPage />} />
        <Route path="/paye-slabs-list" element={<PayeSlabsList />} />
        
        {/* Sick Sheet */}
        <Route path="/sick-sheet" element={<SickSheetPage />} />

        {/* <Route path="/style-guide" element={<StyleGuide />} /> */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
