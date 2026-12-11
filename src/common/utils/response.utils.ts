
export class ResponseUtil {
  // Single object response
  static success<T>(message: string, data: T) {
    return {
      statusCode: 200,
      message,
      data,
    };
  }

  // Multiple objects response
  static successList<T>(message: string, data: T[]) {
    return {
      statusCode: 200,
      message,
      data,
    };
  }

  // Paginated response
  static paginated<T>(
    message: string,
    records: T[],
    page_number: number,
    page_size: number,
    total_records: number,
  ) {
    return {
      statusCode: 200,
      message,
      data: {
        records,
        pagination: {
          page_number,
          page_size,
          total_records,
          total_pages: Math.ceil(total_records / page_size),
        },
      },
    };
  }
}
