// src/pages/Projects.jsx
import React from "react";

import { useState } from 'react'
import { FolderGit2, Plus, Search, Trash2 } from 'lucide-react'
import { useProjects } from '../hooks'
import { useToast } from '../context/ToastContext'
import { projectService } from '../services/api'
import { Button, PageHeader, Badge, Card, EmptyState, Spinner } from '../components/ui'
import { MOCK_PROJECTS, STATUS_BADGE, timeAgo, extractError } from '../utils'
import { cn } from '../utils'

export default function Projects() {
  const { projects: remote, loading, error, refetch } = useProjects()
  const { toast }   = useToast()
  const [search, setSearch] = useState('')
  const [deleting, setDeleting] = useState(null)

  const projects = (remote?.length ? remote : MOCK_PROJECTS)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  const handleDelete = async id => {
    setDeleting(id)
    try {
      await projectService.remove(id)
      toast('Project removed', 'success')
      refetch()
    } catch (err) {
      toast(extractError(err), 'error')
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        subtitle="All your connected repositories"
        actions={
          <Button icon={<Plus size={15} />}>New Project</Button>
        }
      />

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search projects..."
          className="input-base pl-9 py-2 text-sm"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Spinner size={28} /></div>
      ) : projects.length === 0 ? (
        <EmptyState
          icon={<FolderGit2 size={28} />}
          title={search ? 'No results found' : 'No projects yet'}
          description={search ? `No projects match "${search}"` : 'Create your first project to get started.'}
          action={!search && <Button icon={<Plus size={14} />} size="sm">Create Project</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <Card
              key={p.id}
              hover
              className="relative overflow-hidden group"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent" />

              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-surface-700 flex items-center justify-center text-base shrink-0">
                    {p.stack === 'node' ? '⬡' : p.stack === 'python' ? '🐍' : p.stack === 'go' ? '🐹' : '📦'}
                  </div>
                  <div>
                    <p className="text-sm font-mono text-gray-200 font-medium leading-tight">{p.name}</p>
                    <p className="text-[11px] font-mono text-gray-600 mt-0.5">{p.stack || 'unknown'}</p>
                  </div>
                </div>
                <span className={cn('badge text-[10px] shrink-0', STATUS_BADGE[p.status] || 'badge-gray')}>
                  {p.status}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-[11px] font-mono text-gray-600">{timeAgo(p.created_at)}</p>
                <button
                  onClick={() => handleDelete(p.id)}
                  disabled={deleting === p.id}
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-gray-600
                             hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                >
                  {deleting === p.id ? <Spinner size={12} /> : <Trash2 size={12} />}
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
