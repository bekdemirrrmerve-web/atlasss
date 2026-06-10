import { HashRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import type { StudyTask } from '@/types';
import Layout from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import Subjects from '@/pages/Subjects';
import SubjectDetail from '@/pages/SubjectDetail';
import TopicDetail from '@/pages/TopicDetail';
import Formulas from '@/pages/Formulas';
import QuestionBank from '@/pages/QuestionBank';
import QuestionSolver from '@/pages/QuestionSolver';
import ExamTips from '@/pages/ExamTips';
import MemoryTechniques from '@/pages/MemoryTechniques';
import StudyPlanner from '@/pages/StudyPlanner';
import PDFGenerator from '@/pages/PDFGenerator';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [studyPlan, setStudyPlan] = useState<StudyTask[]>([]);

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard studyPlan={studyPlan} />} />
          <Route path="/dersler" element={<Subjects />} />
          <Route path="/dersler/:subjectId" element={<SubjectDetail />} />
          <Route path="/dersler/:subjectId/:topicId" element={<TopicDetail />} />
          <Route path="/formuller" element={<Formulas />} />
          <Route path="/soru-bankasi" element={<QuestionBank />} />
          <Route path="/soru-cozucu" element={<QuestionSolver />} />
          <Route path="/sinav-ipuclari" element={<ExamTips />} />
          <Route path="/ezberleme-teknikleri" element={<MemoryTechniques />} />
          <Route path="/calisma-plani" element={<StudyPlanner studyPlan={studyPlan} setStudyPlan={setStudyPlan} />} />
          <Route path="/pdf-olusturucu" element={<PDFGenerator />} />
        </Routes>
      </Layout>
      <Toaster />
    </HashRouter>
  );
}

export default App;
