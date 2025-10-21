import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { 
  Upload, 
  Search, 
  Filter, 
  MoreHorizontal, 
  FileText, 
  Image, 
  Video, 
  Archive,
  Download,
  Eye,
  Trash2,
  Share
} from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface FileItem {
  id: string
  name: string
  type: 'document' | 'image' | 'video' | 'archive' | 'other'
  size: string
  uploadedBy: string
  uploadedAt: string
  projectId?: string
  url?: string
}

const mockFiles: FileItem[] = [
  {
    id: '1',
    name: 'Project_Brief_v2.pdf',
    type: 'document',
    size: '2.4 MB',
    uploadedBy: 'John Smith',
    uploadedAt: '2024-03-20T10:30:00Z',
    projectId: '1'
  },
  {
    id: '2',
    name: 'Homepage_Mockup.figma',
    type: 'document',
    size: '15.2 MB',
    uploadedBy: 'Sarah Johnson',
    uploadedAt: '2024-03-19T14:20:00Z',
    projectId: '1'
  },
  {
    id: '3',
    name: 'Brand_Assets.zip',
    type: 'archive',
    size: '45.8 MB',
    uploadedBy: 'Sarah Johnson',
    uploadedAt: '2024-03-18T09:15:00Z',
    projectId: '3'
  },
  {
    id: '4',
    name: 'Demo_Video.mp4',
    type: 'video',
    size: '128.5 MB',
    uploadedBy: 'Mike Chen',
    uploadedAt: '2024-03-17T16:45:00Z',
    projectId: '2'
  }
]

interface FileManagerProps {
  projectId?: string
  compact?: boolean
}

export const FileManager: React.FC<FileManagerProps> = ({ projectId, compact = false }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')

  const filteredFiles = mockFiles.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesProject = !projectId || file.projectId === projectId
    return matchesSearch && matchesProject
  })

  const getFileIcon = (type: FileItem['type']) => {
    switch (type) {
      case 'document':
        return <FileText className="w-5 h-5 text-blue-600" />
      case 'image':
        return <Image className="w-5 h-5 text-green-600" />
      case 'video':
        return <Video className="w-5 h-5 text-purple-600" />
      case 'archive':
        return <Archive className="w-5 h-5 text-yellow-600" />
      default:
        return <FileText className="w-5 h-5 text-gray-600" />
    }
  }

  const getFileTypeColor = (type: FileItem['type']) => {
    switch (type) {
      case 'document':
        return 'bg-blue-100 text-blue-800'
      case 'image':
        return 'bg-green-100 text-green-800'
      case 'video':
        return 'bg-purple-100 text-purple-800'
      case 'archive':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleFileSelect = (fileId: string) => {
    setSelectedFiles(prev => 
      prev.includes(fileId) 
        ? prev.filter(id => id !== fileId)
        : [...prev, fileId]
    )
  }

  if (compact) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Recent Files</span>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredFiles.slice(0, 5).map(file => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
              >
                {getFileIcon(file.type)}
                <div className="flex-1">
                  <p className="font-medium text-sm text-gray-900 truncate">{file.name}</p>
                  <p className="text-xs text-gray-600">{file.size} • {formatDate(file.uploadedAt)}</p>
                </div>
                <Button variant="ghost" size="icon" className="w-6 h-6">
                  <Download className="w-3 h-3" />
                </Button>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* File Manager Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">File Manager</h2>
          <p className="text-gray-600">Manage and organize your project files</p>
        </div>
        <Button className="flex items-center space-x-2">
          <Upload className="w-4 h-4" />
          <span>Upload Files</span>
        </Button>
      </div>

      {/* File Controls */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search files..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </Button>
            </div>
            
            {selectedFiles.length > 0 && (
              <div className="flex items-center space-x-2">
                <Badge variant="info">{selectedFiles.length} selected</Badge>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="sm">
                  <Share className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Trash2 className="w-4 h-4 mr-2 text-red-600" />
                  Delete
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Files Grid/List */}
      <Card>
        <CardContent className="p-0">
          {viewMode === 'list' ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left p-4 w-8">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedFiles(filteredFiles.map(f => f.id))
                          } else {
                            setSelectedFiles([])
                          }
                        }}
                      />
                    </th>
                    <th className="text-left p-4 font-medium text-gray-900">Name</th>
                    <th className="text-left p-4 font-medium text-gray-900">Type</th>
                    <th className="text-left p-4 font-medium text-gray-900">Size</th>
                    <th className="text-left p-4 font-medium text-gray-900">Uploaded By</th>
                    <th className="text-left p-4 font-medium text-gray-900">Date</th>
                    <th className="text-left p-4 font-medium text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredFiles.map((file, index) => (
                    <motion.tr
                      key={file.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50"
                    >
                      <td className="p-4">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300"
                          checked={selectedFiles.includes(file.id)}
                          onChange={() => handleFileSelect(file.id)}
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          {getFileIcon(file.type)}
                          <span className="font-medium text-gray-900">{file.name}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant="outline" className={getFileTypeColor(file.type)}>
                          {file.type}
                        </Badge>
                      </td>
                      <td className="p-4 text-gray-600">{file.size}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Avatar name={file.uploadedBy} size="sm" />
                          <span className="text-sm">{file.uploadedBy}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600">{formatDate(file.uploadedAt)}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-6">
              {filteredFiles.map((file, index) => (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-medium transition-all cursor-pointer"
                  onClick={() => handleFileSelect(file.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    {getFileIcon(file.type)}
                    <input
                      type="checkbox"
                      className="rounded border-gray-300"
                      checked={selectedFiles.includes(file.id)}
                      onChange={() => handleFileSelect(file.id)}
                    />
                  </div>
                  <h4 className="font-medium text-sm text-gray-900 truncate mb-2">{file.name}</h4>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{file.size}</span>
                    <Badge variant="outline" className="text-xs">
                      {file.type}
                    </Badge>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="flex items-center space-x-2">
                      <Avatar name={file.uploadedBy} size="sm" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-600">{file.uploadedBy}</p>
                        <p className="text-xs text-gray-400">{formatDate(file.uploadedAt)}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}