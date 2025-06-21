import { BadRequestException } from '@nestjs/common';
import { Pagination } from './pagination';

describe('Pagination', () => {
  describe('constructor', () => {
    it('should create a pagination instance with valid offset and limit', () => {
      const pagination = new Pagination(0, 10);
      expect(pagination).toBeDefined();
      expect(pagination.offset).toBe(0);
      expect(pagination.limit).toBe(10);
    });

    it('should create a pagination instance with string offset and limit', () => {
      const pagination = new Pagination('0', '10');
      expect(pagination).toBeDefined();
      expect(pagination.offset).toBe(0);
      expect(pagination.limit).toBe(10);
    });

    it('should throw BadRequestException if only offset is provided', () => {
      expect(() => new Pagination(0, undefined)).toThrow(BadRequestException);
      expect(() => new Pagination(0, undefined)).toThrow(
        'Both offset and limit should be passed!',
      );
    });

    it('should throw BadRequestException if only limit is provided', () => {
      expect(() => new Pagination(undefined, 10)).toThrow(BadRequestException);
      expect(() => new Pagination(undefined, 10)).toThrow(
        'Both offset and limit should be passed!',
      );
    });

    it('should throw BadRequestException if offset or limit are not numbers', () => {
      expect(() => new Pagination('abc', 10)).toThrow(BadRequestException);
      expect(() => new Pagination('abc', 10)).toThrow(
        'Both offset and limit should be numbers!',
      );
      expect(() => new Pagination(0, 'abc')).toThrow(BadRequestException);
      expect(() => new Pagination(0, 'abc')).toThrow(
        'Both offset and limit should be numbers!',
      );
    });
  });

  describe('hasPagination', () => {
    it('should return true if pagination is defined', () => {
      const pagination = new Pagination(0, 10);
      expect(pagination.hasPagination()).toBe(true);
    });

    it('should return false if pagination is not defined', () => {
      const pagination = new Pagination(undefined, undefined);
      expect(pagination.hasPagination()).toBe(false);
    });
  });

  describe('formatResponse', () => {
    it('should format response with total', () => {
      const pagination = new Pagination(0, 10);
      pagination.setTotal(100);
      const data = [{ id: 1 }, { id: 2 }];
      const response = pagination.formatResponse(data);
      expect(response).toEqual({
        data,
        total: 100,
      });
    });

    it('should throw error if total is not set', () => {
      const pagination = new Pagination(0, 10);
      const data = [{ id: 1 }, { id: 2 }];
      expect(() => pagination.formatResponse(data)).toThrow('Total not set!');
    });

    it('should not throw error if pagination is not defined', () => {
      const pagination = new Pagination(undefined, undefined);
      const data = [{ id: 1 }, { id: 2 }];
      const response = pagination.formatResponse(data);
      expect(response).toEqual({
        data,
        total: 0,
      });
    });
  });

  describe('addPaginationToQuery', () => {
    it('should add pagination to query', () => {
      const pagination = new Pagination(0, 10);
      const query = {};
      const result = pagination.addPaginationToQuery(query);
      expect(result).toEqual({
        offset: 0,
        limit: 10,
      });
    });

    it('should not add pagination to query if pagination is not defined', () => {
      const pagination = new Pagination(undefined, undefined);
      const query = {};
      const result = pagination.addPaginationToQuery(query);
      expect(result).toEqual({});
    });
  });
});
