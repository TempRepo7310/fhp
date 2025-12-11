'use client'
import React from 'react'
import DuplicateLayout from '@/app/duplicateLayout'

function ModuleTestPage({ title, description, icon = '📄' }) {
  return (
    <DuplicateLayout>
      <div className='main-content'>
        <div className='row mb-4'>
          <div className='col-12'>
            <h2 className='fs-20 fw-bold'>{title}</h2>
          </div>
        </div>

        <div className='row'>
          <div className='col-lg-8 mx-auto'>
            <div className='card text-center'>
              <div className='card-body py-5'>
                <div className='fs-48 mb-3'>{icon}</div>
                <h3 className='mb-3'>{title}</h3>
                <p className='text-muted mb-4'>{description}</p>
                <div className='alert alert-info text-start'>
                  <p><strong>✅ Status:</strong> Page Created & Linked</p>
                  <p><strong>📍 Module:</strong> {title}</p>
                  <p><strong>🔗 Route:</strong> Working</p>
                  <small>Ready for feature implementation</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DuplicateLayout>
  )
}

export default ModuleTestPage
