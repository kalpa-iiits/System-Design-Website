'use strict';

const lldTopic = {id:'lld', title:'Low-Level Design', nav:'LLD', icon:'▧', tone:'mint'};
const aiStudyTopics = [
  lldTopic,
  {
    id: 'ai-security', title: 'AI Security', nav: 'AI Security', icon: '⬡', tone: 'mint',
    summary: 'Observability, guardrails, gateways, evaluations, and safe memory.',
  },
  {
    id: 'agentic-ai', title: 'Agentic AI', nav: 'Agentic AI', icon: '⌁', tone: 'violet',
    summary: 'LangChain, LangGraph, state, tools, and supervised workflows.',
  },
  {
    id: 'ml', title: 'Machine Learning', nav: 'ML and DL', icon: '▥', tone: 'blue',
    summary: 'Statistics, classical models, model evaluation, NLP, and deep learning.',
  },
  {
    id: 'rag', title: 'RAG', nav: 'RAG', icon: '⊕', tone: 'amber',
    summary: 'Ingestion, retrieval, reranking, query planning, and evaluation.',
  },
  {
    id: 'mcp', title: 'Model Context Protocol', nav: 'MCP', icon: '⇄', tone: 'pink',
    summary: 'MCP architecture, capabilities, transports, servers, and clients.',
  },
];
