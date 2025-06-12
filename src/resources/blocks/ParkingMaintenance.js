'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import { getProperty } from 'dot-prop'

import { sortByProximity } from '@/resources/utils/sort'
import { timeAgo } from '@/resources/utils/datetime'
import { useLocalStorage } from '@/resources/utils/hooks'
import Alert from '@/resources/components/Alert'
import Button from '@/resources/components/Button'
import BuyMeACoffee from '@/resources/components/BuyMeACoffee'
import Location from '@/resources/components/Location'
import Select from '@/resources/components/Select'
import { centerPoint, getDistanceFromCenter } from '../utils/distance'

const getStatusColor = (percentage, isClosed) => {
  if (isClosed) {
    return {
      text: 'text-blue-400',
      bg: 'bg-blue-400',
      shadow: 'shadow-blue-400',
    }
  }

  if (percentage > 90) {
    return {
      text: 'text-red-400',
      bg: 'bg-red-400',
      shadow: 'shadow-red-400',
    }
  } else if (percentage > 75) {
    return {
      text: 'text-orange-400',
      bg: 'bg-orange-400',
      shadow: 'shadow-orange-400',
    }
  }
  return {
    text: 'text-green-400',
    bg: 'bg-green-400',
    shadow: 'shadow-green-400',
  }
}

const ParkingMaintenance = (props) => {

  return (
    <>
      <BuyMeACoffee />
      <div className="w-full">
        <div>
          <Alert fixed>
            Do not use this service whilst operating a vehicle.
          </Alert>
          <div className="mb-5">
            <div className="flex flex-col lg:flex-row lg:justify-between items-center w-full mx-auto py-5 lg:py-0">
              <div className="flex items-center justify-center w-full">
                <div className="mr-2"></div>
                <div className="flex flex-col items-center justify-center my-2">
                  <h1 className="mb-2 text-3xl font-bold text-center">
                    Norwich Parking
                  </h1>
                  <p>
                    Get the latest live parking information for the Norwich
                    area.
                  </p>

                  <p className="bg-red-100 text-black rounded-md p-10 mt-10 text-lg font-bold max-w-lg">
                    The live data provided by Norfolk County Council's CDMF System has gone offline, 
                    this service will remain offline until this service or an alternative is available.
                  </p>
                </div>
              </div>
             
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

ParkingMaintenance.propTypes = {
  data: PropTypes.any,
}

export default ParkingMaintenance
