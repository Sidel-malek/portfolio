import { useEffect, useRef, useState } from "react";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import PageHeader from "../PageHeader";
import pdf from "../../Assets/CV général référence.pdf";

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const previewRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [numPages, setNumPages] = useState(0);

  useEffect(() => {
    const measure = () => setWidth(previewRef.current.clientWidth);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <>
      <PageHeader title="Resume">
        <p className="lead">
          My education, experience, projects and skills on two pages, in French.
        </p>
        <div className="actions">
          <a href={pdf} download="CV-Sid-El-Mrabet-Malek-Aya.pdf" className="btn">
            <AiOutlineDownload aria-hidden="true" />
            Download the PDF
          </a>
        </div>
      </PageHeader>

      <div className="wrap resume-preview">
        <div ref={previewRef}>
          <Document
            file={pdf}
            loading="Loading the resume..."
            error="The preview could not be loaded. Use the download button instead."
            onLoadSuccess={(doc) => setNumPages(doc.numPages)}
          >
            {width > 0 &&
              Array.from({ length: numPages }, (_, i) => (
                <Page key={i} pageNumber={i + 1} width={width} />
              ))}
          </Document>
        </div>
      </div>
    </>
  );
}

export default ResumeNew;
