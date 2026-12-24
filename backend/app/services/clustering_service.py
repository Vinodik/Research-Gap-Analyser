import numpy as np
from typing import List, Dict, Any
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import logging

logger = logging.getLogger(__name__)

class ClusteringService:
    """Service for semantic similarity, TF-IDF vectorization, and gap clustering."""

    def cluster_gaps(self, gap_items: List[Dict[str, Any]], max_clusters: int = 5) -> List[Dict[str, Any]]:
        if not gap_items:
            return []

        if len(gap_items) <= 2:
            return [{
                "title": f"Core Research Gap: {gap_items[0].get('gap_type', 'General')}",
                "description": gap_items[0].get("description", ""),
                "frequency_count": len(gap_items),
                "severity": gap_items[0].get("severity", "High"),
                "gaps": gap_items
            }]

        try:
            # Combine title and description for vectorization
            texts = [f"{g.get('title', '')} {g.get('description', '')}" for g in gap_items]

            vectorizer = TfidfVectorizer(stop_words='english', min_df=1)
            tfidf_matrix = vectorizer.fit_transform(texts)
            sim_matrix = cosine_similarity(tfidf_matrix)

            # Simple agglomerative / similarity grouping based on similarity threshold > 0.35
            n = len(gap_items)
            visited = [False] * n
            clusters = []

            for i in range(n):
                if visited[i]:
                    continue

                cluster_members = [gap_items[i]]
                visited[i] = True

                for j in range(i + 1, n):
                    if not visited[j] and sim_matrix[i][j] > 0.35:
                        cluster_members.append(gap_items[j])
                        visited[j] = True

                # Determine dominant gap type and highest severity
                gap_types = [m.get("gap_type", "General") for m in cluster_members]
                dominant_type = max(set(gap_types), key=gap_types.count)

                severities = [m.get("severity", "Medium") for m in cluster_members]
                highest_severity = "Critical" if "Critical" in severities else ("High" if "High" in severities else "Medium")

                cluster_title = f"{dominant_type} Limitation Cluster ({len(cluster_members)} papers)"

                clusters.append({
                    "title": cluster_title,
                    "domain": dominant_type,
                    "description": f"Recurring gaps related to {dominant_type.lower()} identified across multiple papers.",
                    "frequency_count": len(cluster_members),
                    "severity": highest_severity,
                    "gaps": cluster_members
                })

            return clusters

        except Exception as e:
            logger.error(f"Error in gap clustering: {e}")
            # Fallback: group by gap_type
            type_map = {}
            for g in gap_items:
                gt = g.get("gap_type", "General")
                type_map.setdefault(gt, []).append(g)

            clusters = []
            for gt, items in type_map.items():
                clusters.append({
                    "title": f"{gt} Research Gaps",
                    "domain": gt,
                    "description": f"Gaps categorized under {gt}.",
                    "frequency_count": len(items),
                    "severity": "High",
                    "gaps": items
                })

            return clusters

clustering_service = ClusteringService()
