import httpx
import logging
import xml.etree.ElementTree as ET
from typing import List, Dict, Any, Optional

logger = logging.getLogger(__name__)

class PaperSearchService:
    """Service to search permitted open research metadata from public APIs (arXiv, CrossRef, Semantic Scholar)."""

    async def search_papers(
        self,
        query: str,
        limit: int = 10,
        year_start: Optional[int] = None,
        year_end: Optional[int] = None
    ) -> List[Dict[str, Any]]:
        results = []

        # 1. Search arXiv API (Public open access papers & metadata)
        arxiv_results = await self._search_arxiv(query, limit=limit)
        results.extend(arxiv_results)

        # 2. Search CrossRef API for DOI & metadata
        if len(results) < limit:
            crossref_results = await self._search_crossref(query, limit=limit - len(results))
            results.extend(crossref_results)

        # Filter by year if specified
        if year_start or year_end:
            filtered = []
            for paper in results:
                yr = paper.get("publication_year")
                if yr:
                    if year_start and yr < year_start:
                        continue
                    if year_end and yr > year_end:
                        continue
                filtered.append(paper)
            return filtered[:limit]

        return results[:limit]

    async def _search_arxiv(self, query: str, limit: int = 10) -> List[Dict[str, Any]]:
        papers = []
        url = f"http://export.arxiv.org/api/query?search_query=all:{query}&start=0&max_results={limit}"
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                res = await client.get(url)
                if res.status_code == 200:
                    root = ET.fromstring(res.text)
                    ns = {"atom": "http://www.w3.org/2005/Atom", "arxiv": "http://arxiv.org/schemas/atom"}

                    for entry in root.findall("atom:entry", ns):
                        title = entry.find("atom:title", ns)
                        summary = entry.find("atom:summary", ns)
                        published = entry.find("atom:published", ns)
                        id_elem = entry.find("atom:id", ns)

                        authors = []
                        for author in entry.findall("atom:author", ns):
                            name_elem = author.find("atom:name", ns)
                            if name_elem is not None and name_elem.text:
                                authors.append(name_elem.text)

                        paper_title = title.text.strip().replace("\n", " ") if title is not None and title.text else "Untitled Paper"
                        abstract = summary.text.strip().replace("\n", " ") if summary is not None and summary.text else ""
                        pub_year = int(published.text[:4]) if published is not None and published.text else 2024
                        paper_url = id_elem.text.strip() if id_elem is not None and id_elem.text else ""

                        papers.append({
                            "title": paper_title,
                            "authors": ", ".join(authors) if authors else "Unknown Authors",
                            "publication_year": pub_year,
                            "publisher_or_journal": "arXiv Preprint",
                            "doi": f"arXiv:{paper_url.split('/')[-1]}",
                            "url": paper_url,
                            "domain": query.title(),
                            "abstract": abstract,
                            "source_type": "arXiv"
                        })
        except Exception as e:
            logger.error(f"arXiv search failed: {e}")

        return papers

    async def _search_crossref(self, query: str, limit: int = 5) -> List[Dict[str, Any]]:
        papers = []
        url = f"https://api.crossref.org/works?query={query}&rows={limit}"
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                res = await client.get(url, headers={"User-Agent": "ResearchGapAI/1.0 (mailto:research@researchgap.ai)"})
                if res.status_code == 200:
                    data = res.json()
                    items = data.get("message", {}).get("items", [])

                    for item in items:
                        title_list = item.get("title", [])
                        title = title_list[0] if title_list else "Untitled"

                        authors_list = item.get("author", [])
                        authors = [f"{a.get('given', '')} {a.get('family', '')}".strip() for a in authors_list]

                        issued = item.get("issued", {}).get("date-parts", [[2024]])
                        pub_year = issued[0][0] if issued and issued[0] else 2024

                        container = item.get("container-title", ["Academic Journal"])
                        journal = container[0] if container else "Academic Journal"

                        doi = item.get("DOI", "")
                        paper_url = item.get("URL", f"https://doi.org/{doi}" if doi else "")
                        abstract = item.get("abstract", f"Paper on {query} published in {journal}.")

                        papers.append({
                            "title": title,
                            "authors": ", ".join(authors) if authors else "Unknown Authors",
                            "publication_year": pub_year,
                            "publisher_or_journal": journal,
                            "doi": doi,
                            "url": paper_url,
                            "domain": query.title(),
                            "abstract": abstract,
                            "source_type": "CrossRef/IEEE"
                        })
        except Exception as e:
            logger.error(f"CrossRef search failed: {e}")

        return papers

paper_search_service = PaperSearchService()
