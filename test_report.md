# RAG Retrieval Testing Report

**Test ID:** eval_1765751236
**Timestamp:** 2025-12-15T03:27:16.853754
**Search Type:** hybrid
**Total Queries:** 50
**Successful Retrievals:** 50

## Performance Metrics

| Metric | Value | Target | Status |
|--------|-------|--------|--------|
| Average Relevance Score | 0.5094 | > 0.82 | ✗ FAIL |
| Threshold Pass Rate | 2.00% | > 80% | ✗ FAIL |
| Contextual Correctness Rate | 85.00% | > 90% | ✗ FAIL |
| Average Latency | 563.61ms | < 300ms | ✗ FAIL |
| Total Execution Time | 28.18s | - | - |

## Success Criteria Status

- **Top-5 relevance > 0.82**: ✗ FAIL
- **Threshold pass rate ≥ 80%**: ✗ FAIL
- **Contextual correctness ≥ 90%**: ✗ FAIL
- **Latency < 300ms**: ✗ FAIL

## Sample Results

### Top Performing Queries

**Query 1:** What are Vision-Language-Action models in robotics?
**Top Relevance Score:** 0.8244
**Successful Retrieval:** Yes
**Sample Content:** Evaluate the performance and safety of VLA-based robotic systems
13.1 Introduction to Vision-Language-Action Models
​
Vision-Language-Action (VLA) models represent a significant advancement in robotic...

**Query 2:** Explain the concept of nodes and topics in ROS 2
**Top Relevance Score:** 0.7506
**Successful Retrieval:** Yes
**Sample Content:** Differentiate between topics (publish/subscribe), services (request/reply), and actions (goal/cancel/feedback/result).
Implement basic ROS 2 nodes in Python using
rclpy
.
Design communication patterns...

**Query 3:** How to deploy Isaac ROS on Jetson platforms?
**Top Relevance Score:** 0.7496
**Successful Retrieval:** Yes
**Sample Content:** Deploy a navigation stack using Isaac ROS components on a Jetson-powered robot.
10.8 Chapter Summary
​
Isaac ROS provides significant performance improvements for perception and navigation tasks on NV...

**Query 4:** What is the role of simulation in humanoid development?
**Top Relevance Score:** 0.7482
**Successful Retrieval:** Yes
**Sample Content:** Validate simulation results against real-world robot behavior
6.1 Introduction to Robot Simulation
​
Robot simulation plays a critical role in the development and testing of robotic systems. It allows...

**Query 5:** Explain Isaac ROS navigation stack
**Top Relevance Score:** 0.7460
**Successful Retrieval:** Yes
**Sample Content:** Deploy a navigation stack using Isaac ROS components on a Jetson-powered robot.
10.8 Chapter Summary
​
Isaac ROS provides significant performance improvements for perception and navigation tasks on NV...


## Detailed Results Summary

- **Total Queries Tested:** 50
- **Successful Retrievals:** 50
- **Success Rate:** 100.00%
- **Average Relevance Score (Top-5):** 0.5094
- **Threshold Pass Rate (> 0.82):** 2.00%
- **Contextual Correctness Rate:** 85.00%
- **Average Query Latency:** 563.61ms
- **Total Execution Time:** 28.18s

## Recommendations

Based on the test results:

1. Performance needs improvement in one or more areas.
2. Consider optimizing for faster response times.
3. Consider improving relevance scoring.

